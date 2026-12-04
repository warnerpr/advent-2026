// See 03_problem.txt

// Deisgn
// scan entire forest into 2d array (matrix)
// iterate array
// when a tree is found, check to see if there are trees that align with it on grid
// if it's a grid, record indexes of grid in a map to de-duplicate

const sample_map_1: string =
`#.#.#
.....
#.#.#
.....
#.#.#`;
const TREE = "#";

import { readFileSync } from "node:fs";

// open file
function readInputFile(fname: string = "input.txt"): string {
    
    return readFileSync(fname, "utf-8"); 
}

// read string it into a matrix
function buildMap(inputString: string): string[][] {
    const map: string[][] = [];
    const lines: string[] = inputString.trim().split("\n");
    for (const line of lines) {
        const lineArray: string[] = line.trim().split("");
        map.push(lineArray);
    }
    return map
}

// find grids by iterating through, return list of grid corners
function findGrids(map: string[][]): [number, number][] {
    const coordinates: [number, number][] = []
    let rowI: number = 0
    for (const row of map) {
        let colI: number = 0;
        for (const val of row) {
//            if (val == TREE) {
//                for (const i in )
//            }
            colI += 1;
        }
        rowI += 1;
    }
    return coordinates
}

// const map: string[][] = buildMap(sample_map_1)
// console.log(map)

///////////////////////////////////////////////////
// different approach
// a square of trees should look like
// (x, y), (x+S, y), (x, y+S), (x+S, y+S)
// where S is the size of the square
// I think we can just scan the string iteratively rather than building a matrix

const xxx: string =  
`#.#.#
.....
#.#.#
.....
#.#.#`;

const yyy = 
`#####
#####
#####
#####
#####`;

const zzz = 
`#.#.#
.....
#.#.#
.....
#.#.#`;


function countSquares(map: string): number {

    // get everything on a single line for this approach
    const sMap = map.replaceAll(/[\r\n]+/g, "");
    const rows: number = map.trim().split("\n").length
    const cols: number = map.trim().split("\n")[0].length

    const row = (n: number) => Math.trunc(n / rows);
    const col = (n: number) => n % cols;
    const iFC = (r: number, c: number) => ((r * rows) + (c))

    let squares: number = 0;
    let index: number = 0;

    for (const char of sMap) {
        if (char == TREE) {
            // console.log(["TREE", index, row(index), col(index)])
            let gridSize: number = 1;
            while (((row(index) + gridSize) < rows) && ((col(index) + gridSize) < cols)) {
                // console.log(["GRID SEARCH", index, row(index), col(index), gridSize])
                if (sMap[iFC(row(index) + gridSize, col(index))] == TREE &&
                    sMap[iFC(row(index) , col(index) + gridSize)] == TREE && 
                    sMap[iFC(row(index)  + gridSize, col(index) + gridSize)] == TREE) {
                        // console.log(['SQUARE', row(index), col(index), gridSize])
                        squares += 1;
                    }
                gridSize += 1;
            }
        }
        index += 1;
    }
    console.log(squares)
    return squares
}

console.assert(countSquares(xxx) == 5)
console.assert(countSquares(zzz) == 5)
console.assert(countSquares(yyy) == 30)
