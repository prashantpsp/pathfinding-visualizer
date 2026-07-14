export function getNeighbours(node, grid){
    const neighbours = [];
    const { row, col } = node;
    const numRows = grid.length;
    const numCols = grid[0].length;

    if(row>0) neighbours.push(grid[row-1][col]);            // up
    if(row<numRows-1) neighbours.push(grid[row+1][col]);    // down
    if(col>0) neighbours.push(grid[row][col-1]);            // left
    if(col<numCols-1) neighbours.push(grid[row][col+1]);    // right

    return neighbours.filter( neighbour => !neighbour.isWall);  //remove a neighbour which is wall
}

export function getPathInOrder(endNode){
    const path = [];
    let currentNode = endNode;

    while(currentNode != null){
        path.unshift(currentNode);
        currentNode = currentNode.previousNode;
    }
    return path;
}