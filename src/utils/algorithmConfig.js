export const ALGORITHM_CONFIG = {
    bfs: {
        label: "Breadth-First Search",
        visitedColor: "bg-blue-400",
        pathColor: "bg-yellow-300",
        description: "Guarantess shortest path, explores equally in all directions.",
    },
    dijkstra: {
        label: "Dijkstra's Algorithm",
        visitedColor: "bg-cyan-400",
        pathColor: "bg-orange-400",
        description: "Shortest path with weight.",
    },
    astar: {
        label: "A* Search",
        visitedColor: "bg-purple-400",
        pathColor: "bg-green-300",
        description: "Uses heuristic."
    }
}