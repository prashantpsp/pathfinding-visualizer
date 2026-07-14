import { getNeighbours, getPathInOrder } from "./helpers.js";

export function bfs(grid, startNode, endNode){
    const visitedNodesInOrder = [];
    const queue = [startNode];

    startNode.isVisited = true;

    while(queue.length > 0){
        const currentNode = queue.shift();
        visitedNodesInOrder.push(currentNode);

        if(currentNode === endNode){
            return {
                visitedNodesInOrder,
                shortestPath: getPathInOrder(endNode),
            }
        }

        const neighbours = getNeighbours(currentNode, grid);

        for(const neighbour of neighbours){
            if(neighbour.isVisited) continue;

            neighbour.isVisited = true;
            neighbour.previousNode = currentNode;
            queue.push(neighbour);
        }
    }

    return {
        visitedNodesInOrder,
        shortestPath: [],   //no path found
    }
}