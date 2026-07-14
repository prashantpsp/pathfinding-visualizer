import { useCallback, useState, useRef } from 'react'
import { createGrid, resetGridVisuals } from './utils/gridHelpers';
import Grid from './components/Grid/Grid';
import {bfs} from './algorithms/bfs'
import Toolbar from './components/Toolbar/Toolbar';
import { dijkstra } from './algorithms/dijkstra';
import { astar } from './algorithms/astar';
import { ALGORITHM_CONFIG } from './utils/algorithmConfig';
import StatsBar from './components/StatsBar/StatsBar';
import Legend from './components/Legend/Legend';
import InstructionBar from './components/InstructionBar/InstructionBar';

const ROWS = 20;
const COLS = 50;
function App() {
  const [grid, setGrid] = useState(() => createGrid(ROWS, COLS));
  const [algorithm, setAlgorithm] = useState("bfs");
  const [isRunning, setIsRunning] = useState(false);
  const [selectedWeight, setSelectedWeight] = useState(5);
  const [isWeightMode, setIsWeightMode] = useState(false);
  const [stats, setStats] = useState({
    nodesVisited:0,
    pathLength:0,
    totalCost: 0,
    isComplete:false,
  })

  const isMouseDown = useRef(false);
  const isRunningRef = useRef(false);
  const pathCellsRef = useRef(new Set());

  const nodeRefs = useRef(
    Array.from({length: ROWS}, () => Array(COLS).fill(null))
  )

  const handleMouseDown = useCallback((row, col) => {
    if(isRunningRef.current) return;

    isMouseDown.current = true;

    setGrid(prev => {
      const newGrid = prev.map(r => r.map(n => ({...n})));
      const node = newGrid[row][col];
      if(node.isStart || node.isEnd) return prev;

      if(isWeightMode){
        node.isWall = false;
        node.weight = node.weight > 1 ? 1 : selectedWeight;
      }
      else{
        node.weight = 1;
        node.isWall = !node.isWall;
      }
      return newGrid;
    })
  },[selectedWeight, isWeightMode])

  const handleMouseEnter = useCallback((row, col) => {
    if(!isMouseDown.current || isRunningRef.current) return;
    
    setGrid(prev => {
      const newGrid = prev.map(r => r.map(n => ({...n})))
      const node = newGrid[row][col];
      if(node.isStart || node.isEnd) return prev;

      if(isWeightMode){
        node.isWall = false;
        node.weight = selectedWeight;
      }
      else{
        node.weight = 1;
        node.isWall = true;
      }
      return newGrid;
    })
  }, [selectedWeight, isWeightMode])

  const handleMouseUp = useCallback(() => {
    isMouseDown.current = false;
  },[])

  function findStartAndEnd(currentGrid){
    let startNode = null;
    let endNode = null;

    for(const row of currentGrid){
      for(const node of row){
        if(node.isStart) startNode = node;
        if(node.isEnd) endNode = node;
      }
    }

    return { startNode, endNode };
  }

  function paintCell(row, col, colorClass, isPathPaint=false){
    const el = nodeRefs.current[row]?.[col];
    if(!el) return;
    
    const node = grid[row][col];

    if(!isPathPaint && node.weight>1)
      return;
    if (!isPathPaint && pathCellsRef.current.has(`${row}-${col}`)) return;
    
    el.classList.remove(
      "bg-gray-800",
      "bg-blue-400", "bg-yellow-300",
      "bg-cyan-400",  "bg-orange-400",
      "bg-purple-400","bg-green-300",
      "bg-amber-600", "bg-amber-700",
      "bg-amber-800", "bg-amber-900"
    )
    el.classList.add(colorClass);
  }

  const handleVisualize = useCallback(() => {
    if(isRunningRef.current) return;
    //very imp logs
    console.log("Selected algorithm:", algorithm);
    console.log("dijkstra function:", dijkstra);
    console.log("bfs function:", bfs);
    
    const gridCopy = resetGridVisuals(grid).map(row => row.map(n => ({...n})));
    const { startNode, endNode } = findStartAndEnd(gridCopy);

    if(!startNode || !endNode) return;

    const algorithmFn = algorithm === "dijkstra" ? dijkstra : algorithm === "astar" ? astar : bfs;
    const {visitedNodesInOrder, shortestPath } = algorithmFn(gridCopy, startNode, endNode);

    if (!visitedNodesInOrder) {
      console.error("Algorithm returned undefined — check imports in algorithm file");
      return;
    }

    const {visitedColor, pathColor} = ALGORITHM_CONFIG[algorithm];

    isRunningRef.current = true;
    setIsRunning(true);

    visitedNodesInOrder.forEach((node, i) => {
      setTimeout(() => {
        if(!node.isStart && !node.isEnd){
          paintCell(node.row, node.col, visitedColor);
        }

        setStats(prev => ({...prev, nodesVisited: i+1, isComplete:false}))

        //path animation
        if(i=== visitedNodesInOrder.length-1){
          setTimeout(() => animatePath(shortestPath, pathColor), 20);
        }

      }, 20*i);
    })
  },[grid, algorithm]);

  function animatePath(shortestPath, pathColor){
    if(shortestPath.length === 0){
      isRunningRef.current = false;
      setIsRunning(false);
      setStats(prev => ({...prev, isComplete:true}))

      alert("No path exists.");
      return;
    }
    pathCellsRef.current.clear();

    const totalCost = shortestPath.reduce((sum, node) => sum+node.weight, 0);
    shortestPath.forEach((node,i) => {
      setTimeout(() => {
        if(!node.isStart && !node.isEnd){
          paintCell(node.row, node.col, pathColor, true);
          pathCellsRef.current.add(`${node.row}-${node.col}`);
        }

        //unlock buttons
        if(i === shortestPath.length-1){
          isRunningRef.current = false;
          setIsRunning(false);

          setStats({
            nodesVisited: shortestPath.length > 0 ? pathCellsRef.current.size : 0,
            pathLength: shortestPath.length,
            totalCost,
            isComplete: true,
          })
          shortestPath.forEach(pathNode => {
          const actualNode = grid[pathNode.row][pathNode.col];
          if (actualNode.weight > 1 && !pathNode.isStart && !pathNode.isEnd) {
            const el = nodeRefs.current[pathNode.row]?.[pathNode.col];
            if (el) {
              el.classList.add("ring-2", "ring-white", "ring-inset");
            }
          }
        })
      }
      }, 40*i);
    })
  }

  const handleClear = useCallback(() => {
    if(isRunningRef.current) return;
    pathCellsRef.current.clear();
    setStats({
      nodesVisited: 0,
      pathLength: 0,
      totalCost: 0,
      isComplete: false,
    })
    setGrid(createGrid(ROWS, COLS));

    for(let r=0; r<ROWS; r++){
      for(let c=0; c<COLS; c++){
        const el = nodeRefs.current[r]?.[c];
        if(el){
          el.classList.remove(
            "bg-blue-400", "bg-yellow-300",
            "bg-cyan-400",  "bg-orange-400",
            "bg-purple-400","bg-green-300",
            "bg-amber-600", "bg-amber-700",
            "bg-amber-800", "bg-amber-900",
            "bg-gray-200",
            "ring-2", "ring-white", "ring-inset",
          );
          el.classList.add("bg-gray-800");
        }
      }
    }
  },[]);


  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center py-8 gap-6"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      <h1 className="text-3xl font-bold tracking-tight text-blue-400">
        Pathfinding Visualizer
      </h1>
      <Toolbar
        onVisualize={handleVisualize}
        onClear={handleClear}
        isRunning={isRunning}
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        selectedWeight={selectedWeight}
        setSelectedWeight={setSelectedWeight}
        isWeightMode={isWeightMode}
        setIsWeightMode={setIsWeightMode}
      />
      <StatsBar
        stats={stats}
        algorithm={algorithm}
        isRunning={isRunning}
      />

      <Grid
        grid={grid}
        nodeRefs={nodeRefs}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseUp={handleMouseUp}
      />

      <Legend algorithm={algorithm}/>

      <InstructionBar isWeightMode={isWeightMode}/>
    </div>
  )
}

export default App
