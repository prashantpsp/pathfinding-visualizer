import React from 'react'
import { ALGORITHM_CONFIG } from '../../utils/algorithmConfig'

const Toolbar = ({onVisualize, onClear, isRunning, algorithm, setAlgorithm, selectedWeight, setSelectedWeight, isWeightMode, setIsWeightMode}) => {
  const config = ALGORITHM_CONFIG[algorithm];
  return (
    <div className='flex flex-wrap gap-3 items-center justify-center'>
      
      <select
        value={algorithm}
        onChange={(e) => setAlgorithm(e.target.value)}
        disabled={isRunning}
        className='px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-sm'
      >
        {
          Object.entries(ALGORITHM_CONFIG).map(([key, val]) => (
            <option key={key} value={key}>{val.label}</option>
          ))
        }
      </select>
      
      <div className='flex rounded-md overflow-hidden border border-gray-600'>
        <button
          onClick={() => setIsWeightMode(false)}
          disabled={isRunning}
          className={`px-3 py-2 text-sm transtion-colors ${!isWeightMode ? "bg-gray-500 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}
        >
          Walls
        </button>

        <button
          onClick={() => setIsWeightMode(true)}
          disabled={isRunning}
          className={`px-3 py-2 text-sm transition-colors ${isWeightMode ? "bg-amber-700 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}
        >
          Weight
        </button>
      </div>
      {isWeightMode && (
        <select
          value={selectedWeight}
          onChange={(e) => setSelectedWeight(Number(e.target.value))}
          disabled={isRunning}
          className='px-2 py-1 bg-gray-800 border border-gray-600 rounded-md text-sm'
        >
          <option value={2}>2 - Light</option>
          <option value={5}>5 - Medium</option>
          <option value={10}>10 - Heavy</option>
        </select>
      )}

      <button
        onClick={onVisualize}
        disabled={isRunning}
        className='px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-md font-medium transition-colors'
      >
        Visualize
      </button>

       <button
        onClick={onClear}
        disabled={isRunning}
        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed rounded-md font-medium transition-colors"
      >
        Clear board
      </button>
    </div>
  )
}

export default Toolbar
