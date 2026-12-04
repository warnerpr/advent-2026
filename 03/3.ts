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

console.assert(countSquares(readInputFile()) == 288)


const one_1 =
`#...#
.....
.....
.....
#...#`;

const one_2 =
`.#...
....#
.....
#....
...#.`;

const one_3 =
`..#..
.....
#...#
.....
..#..`

const one_4 =
`....#..
.......
#......
.......
......#
.......
..#....`

// These maps each contain 6 squares (four small squares, a medium square, and a large square):
const six_1 = 
`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`;

const six_2 = 
`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`;

// ..#........#...#....#...#...#....#...#........#..


// function searchForSquares(sMap: string): number {
//    let squaresFound: number = 0;
//    let tLoc = sMap.indexOf(TREE)
//    sMap.slice(tLoc)
//    return squaresFound
//}

function angleCountSquares(map: string): number {
    let squares: number = 0;
    // get everything on a single line for this approach
    const sMap = map.replaceAll(/[\r\n]+/g, "");
    console.log(sMap)

    let index: number = 0;

    for (const char of sMap) {
        if (char == TREE) {
            // console.log(["possible top left corner found", index])
            // possible start of a tree square
            let tI = index + 1;

            while ((tI < (sMap.length - index) / 2)) {
                if (sMap[tI] == TREE) {
                    // console.log(["possible top right corner found", tI, tI - index])
                    // possible top found
                    let sI = tI + 1;
                    while (sI < sMap.length) { // I think end is too far
                        // console.log(["checking bottom left and bottom right", sI, sI + (tI - index)])
                        if ((sMap[sI] == TREE) && (sMap[sI + (tI - index)] == TREE)) {
                            console.log(["square found", index, tI, sI, sI + tI])
                            squares += 1;
                        }
                        sI += 1;
                    }
                }
                tI += 1;
            }
        }
        index += 1;
    }
    return squares
}

console.log("PART 2")
console.assert(angleCountSquares(one_1) == 1)
console.assert(angleCountSquares(one_2) == 1)
console.assert(angleCountSquares(one_3) == 1)
console.assert(angleCountSquares(one_4) == 1)
console.log(angleCountSquares(six_1))

// A  B  C              D  E  F              H  I  G
// #..#..#..............#..#..#..............#..#..#
//           1         2         3         4
// 01234567890123456789012345678901234567890123456789
// B, D, F, H
// 3, 


// ....#.........#...................#.........#....
// 01234567890123456789012345678901234567890123456789
//           1         2         3         4
// 4, 14, 34, 44