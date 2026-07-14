function InstructionBar({ isWeightMode }) {
  return (
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-gray-500">
      <span>
        <kbd className="px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded font-mono">
          drag
        </kbd>
        {" "}to draw walls
      </span>
      <span>
        <kbd className="px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded font-mono">
          weights mode
        </kbd>
        {" "}then drag for weights
      </span>
      <span>
        <kbd className="px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded font-mono">
          clear
        </kbd>
        {" "}to reset the board
      </span>
    </div>
  );
}

export default InstructionBar;