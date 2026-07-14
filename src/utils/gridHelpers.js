export function createNode(row, col) {
    return {
        row,
        col,
        isStart: false,
        isEnd: false,
        isWall: false,
        isVisited: false,
        isPath: false,
        distance: Infinity,
        gCost: Infinity,
        hCost: Infinity,
        fCost: Infinity,
        previousNode: null,
        weight: 1,
    }
}

export function createGrid(rows, cols){
    const grid = [];

    for(let r=0; r<rows; r++){
        const row = [];
        for(let c=0; c<cols; c++){
            row.push(createNode(r,c));
        }
        grid.push(row);
    }
    
    const startRow = Math.floor(rows/2);
    const startCol = Math.floor(cols/4);
    const endRow = Math.floor(rows/2);
    const endCol = Math.floor((3*cols)/4);

    grid[startRow][startCol].isStart = true;
    grid[endRow][endCol].isEnd = true;

    return grid;
}

export function cloneGrid(grid){
    return grid.map(row => row.map(node => ({...node})));
}

export function resetGridVisuals(grid){
    return grid.map(row => 
        row.map(node =>({...node,
            isVisited: false,
            isPath: false,
            distance: Infinity,
            gCost: Infinity,
            hCost: 0,
            fCost: Infinity,
            previousNode: null,
        }))
    )
}