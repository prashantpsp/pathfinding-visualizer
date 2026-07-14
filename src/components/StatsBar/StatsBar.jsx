import React from 'react'
import { ALGORITHM_CONFIG } from '../../utils/algorithmConfig'

function StatItem({label, value, color}){
    return (
        <div className='flex flex-col items-center gap-1 px-5'>
            <span className={`text-2xl font-mono font-bold tabular-nums ${color}`}>
                {value}
            </span>

            <span className='text-xs text-gray-500 uppercase tracking-wider'>
                {label}
            </span>
        </div>
    )
}
const StatsBar = ({stats, algorithm, isRunning}) => {
    const config = ALGORITHM_CONFIG[algorithm];
    
    const statusText = isRunning ? "Running..." : stats.isComplete ? "Complete" : "Ready";

    const statusColor = isRunning ? "text-yellow-400" : stats.isComplete ? "text-green-400" : "text-gray-500";
  return (
    <div className='flex items-center gap-0 bg-gray-900 border border-gray-800 rounded-lg overflow-hidden divide-x divide-gray-800'>
        <div className='flex items-center gap-2 px-4 py-3'>
            <div className={`w-2 h-2 rounded-full ${isRunning ? "bg-yellow-400 animate-pulse" : stats.isComplete ? "bg-green-400" : "bg-gray-600"}`}/>
            <span className={`text-xs font-medium ${statusColor}`}>
                {statusText}
            </span>
        </div>

        <StatItem
            label='Nodes Explored'
            value={stats.nodesVisited}
            color={config.visitedColor.replace("bg-", "text-")}
        />
        <StatItem
            label='Path Length'
            value={stats.pathLength || "-"}
            color={config.visitedColor.replace("bg-", "text-")}
        />
        <StatItem
            label='Total Cost'
            value={stats.totalCost || "-"}
            color="text-gray-300"
        />
    </div>
  )
}

export default StatsBar
