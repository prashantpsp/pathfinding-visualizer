import { getNeighbours, getPathInOrder } from "./helpers.js";
import { MinHeap } from "./MinHeap.js";

export function dijkstra(grid, startNode, endNode){
    const visitedNodesInOrder = [];

    startNode.distance = 0;
    const heap = new MinHeap((a,b) => a.distance - b.distance);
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

            const tentativeDistance = currentNode.distance + neighbour.weight;

            if(tentativeDistance < neighbour.distance){
                neighbour.distance = tentativeDistance;
                neighbour.previousNode = currentNode;
                heap.insert(neighbour);  //re-insert with the updated (smaller) distance
            }
        }
    }
    return {
        visitedNodesInOrder,
        shortestPath: []
    }
}