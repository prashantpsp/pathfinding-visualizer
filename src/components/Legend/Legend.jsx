import React from 'react'
import { ALGORITHM_CONFIG } from '../../utils/algorithmConfig'

function LegendItem({color, label, border}){
    return (
        <div className='flex items-center gap-2'>
            <div className={`w-4 h-4 rounded-sm ${color} ${border || ""} shrink-0`}/>
            <span className='text-xs text-gray-400'>{label}</span>
        </div>
    )
}
const Legend = ({algorithm}) => {
    const config = ALGORITHM_CONFIG[algorithm];

  return (
    <div className='flex flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg'>
        <LegendItem color="bg-green-500" label="Start node"/>
        <LegendItem color="bg-red-400" label="End node"/>
        <LegendItem color="bg-gray-200" label="Wall"/>
        <LegendItem color="bg-amber-700" label="Weighted Node"/>

        {/* <div className='w-px bg-gray-700 self-stretch mx-1'> */}
            <LegendItem
                color={config.visitedColor}
                label="Explored"
            />
            <LegendItem
                color={config.pathColor}
                label="Shortest Path"
            />
        {/* </div> */}
    </div>
  )
}

export default Legend
