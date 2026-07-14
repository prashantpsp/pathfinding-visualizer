import React, { memo, forwardRef } from 'react'

function getWeightStyle(weight){
  if(weight >= 10)
    return "bg-amber-600";
  if(weight >= 7)
    return "bg-amber-700";
  if(weight >= 4)
    return "bg-amber-800";
}
const Node = memo(forwardRef(({node, onMouseDown, onMouseEnter, onMouseUp}, ref) => {
    const {isStart, isEnd, isWall, weight} = node;

    function getNodeStyle(){
        if (isStart) return "bg-green-500";
        if (isEnd) return "bg-red-400";
        if (isWall) return "bg-gray-200";
        // if (isPath) return "bg-yellow-300";
        // if (isVisited) return "bg-blue-400 opacity-75";

        if(weight > 1) return getWeightStyle(weight);
        return "bg-gray-800";
    }
  return (
    <div
        ref={ref}
        data-row={node.row}
        data-col={node.col}
        className={`w-6 h-6  border-[0.5px] border-gray-700 transition-colors duration-100 ${getNodeStyle()}`}
        
        onMouseDown={(e) => {
          e.preventDefault();
          onMouseDown(node.row, node.col)}}

        onMouseEnter={() => {
          //console.log("enter", node.row, node.col);
          onMouseEnter(node.row, node.col)}}
        onMouseUp={onMouseUp}
        onContextMenu={(e) => e.preventDefault()}
    />
  )
}
)
)
export default Node
