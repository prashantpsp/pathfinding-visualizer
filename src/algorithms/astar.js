import { getNeighbours, getPathInOrder } from "./helpers";
import { MinHeap } from "./MinHeap";

function heuristic(node, endNode){
    return (
        Math.abs(node.row - endNode.row) + Math.abs(node.col - endNode.col)
    )
}

export function astar(grid, startNode, endNode){
    const visitedNodesInOrder = [];

    startNode.gCost = 0;
    startNode.hCost = heuristic(startNode, endNode);
    startNode.fCost = startNode.gCost + startNode.hCost;

    const heap = new MinHeap((a,b) => {
        if(a.fCost !== b.fCost)
            return a.fCost - b.fCost;

        return a.hCost - b.hCost;
    })

    heap.insert(startNode);

    while(!heap.isEmpty()){
        const currentNode = heap.extractMin();

        if(currentNode.isVisited)
            continue;

        currentNode.isVisited = true;
        visitedNodesInOrder.push(currentNode);

        if(currentNode === endNode){
            return {
                visitedNodesInOrder,
                shortestPath: getPathInOrder(endNode)
            }
        }

        const neighbours = getNeighbours(currentNode, grid);

        for(const neighbour of neighbours){
            if(neighbour.isVisited)
                continue;

            const tentativeGCost = currentNode.gCost + neighbour.weight;

            if(tentativeGCost < neighbour.gCost){
                neighbour.gCost = tentativeGCost;
                neighbour.hCost = heuristic(neighbour, endNode);
                neighbour.fCost = neighbour.gCost + neighbour.hCost;
                neighbour.previousNode = currentNode;
                heap.insert(neighbour);
            }
        }
    }
    return {
        visitedNodesInOrder,
        shortestPath: [],
    }
}