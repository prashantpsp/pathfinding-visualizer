import React from 'react'
import Node from '../Node/Node'

const Grid = ({grid, onMouseDown, onMouseEnter, onMouseUp, nodeRefs}) => {
  return (
    <div className='inline-block border border-gray-700 select-none'
      onDragStart={(e) => e.preventDefault()}
    >
      {grid.map((row, rowIdx) => (
        <div key={rowIdx} className='flex'>
            {row.map((node) => (
                <Node
                  ref={(el) => {
                    if(nodeRefs.current[node.row]){
                      nodeRefs.current[node.row][node.col] = el;
                    }
                  }}
                  key={`${node.row}-${node.col}`}
                  node={node}
                  onMouseDown={onMouseDown}
                  onMouseEnter={onMouseEnter}
                  onMouseUp={onMouseUp}
                />
            ))}
        </div>
      ))}
    </div>
  )
}

export default Grid
