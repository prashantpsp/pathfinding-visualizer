import { bfs } from "./bfs.js";
import { createGrid } from "../utils/gridHelpers.js";

// Build a small 5x5 test grid manually
const grid = createGrid(5, 5);
const startNode = grid[2][1];
const endNode = grid[2][3];

startNode.isStart = true;
endNode.isEnd = true;

const result = bfs(grid, startNode, endNode);

console.log("Visited order:", result.visitedNodesInOrder.map(n => `(${n.row},${n.col})`));
console.log("Shortest path:", result.shortestPath.map(n => `(${n.row},${n.col})`));