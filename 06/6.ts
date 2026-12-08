// 7-8
// 6-9,8
// 1-4,6
// 5-7,6,2
// 9-2,4
// 3-1
// 8-3

const exIns = 
`7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

const fiveByFive = `
1-2,6
2-3,7
3-4,8
4-5,9
5-10
6-7,11
7-8,12
8-9,13
9-10,14
10-15
11-12,16
12-13,17
13-14,18
14-15,19
15-20
16-17,21
17-18,22
18-19,23
19-20,24
20-25
21-22
22-23
23-24
24-25
`

// build the full connectivity graph in a dict / map with redundant unidirectional data
// delete the edges, that is those with 2 or 3 connections, then iterate

import { readFileSync } from "node:fs";
const log = console.log.bind(console);
const assert = console.assert.bind(console);

// open file
function readInputFile(fname: string = "input.txt"): string {
    
    return readFileSync(fname, "utf-8"); 
}

function completeMap(insMap: Map<number, Set<number>>): Map<number, Set<number>> {
    for (const [point, conns] of insMap) {
        for (const conn of conns) {
            if (insMap.has(conn) == false) {insMap.set(conn, new Set<number>)}
            insMap.get(conn).add(point)
        }
    }
    return insMap;
}

function getConnMap(ins: string): Map<number, Set<number>> {
    const lines = ins.trim().split("\n");
    const insMap = new Map<number, Set<number>>();
    for (const line of lines) {
        const chunks = line.split('-');
        const point = parseInt(chunks[0]);
        const conns = new Set<number>(chunks[1].split(",").map(Number));
        insMap.set(point, conns);
    }
    return completeMap(insMap)
}
// log(getConnMap(exIns))

// had Claude write the test quick

const expected: [number, number[]][] = [[7,[8,5]],[6,[9,8,1,5]],[1,[4,6,3]],[5,[7,6,2]],[9,[2,4,6]],[3,[1,8]],[8,[3,7,6]],[4,[1,9]],[2,[5,9]]];

const actual: Map<number, Set<number>> = getConnMap(exIns);
console.assert(
  actual.size === expected.length &&
    expected.every(([k, vs]) => actual.get(k)?.size === vs.length && vs.every((v) => actual.get(k)!.has(v))),
  "map mismatch", actual,
);

// remove the notes with less than 4 connections,
// make it recursive to handle large grids

function recRmEdge(insMap: Map<number, Set<number>>): Map<number, Set<number>> {
    for (const [point, conns] of insMap) { 
        if (conns.size < 4) {
            insMap.delete(point)
        }
    }
    // if there is more then one node, remove the next outer layer
    if (insMap.size > 1) {
        recRmEdge(insMap)
    }
    return insMap
}

function rmPt(pt:number, insMap: Map<number, Set<number>>) {
    for (const [point, conns] of insMap) {
        conns.delete(pt)
    } 
    insMap.delete(pt)
}

function iterRmEdge(insMap: Map<number, Set<number>>): Map<number, Set<number>> {
    while (insMap.size > 1) {
        let delCount = 0;
        const ptsToRm: number[] = [];
        for (const [point, conns] of insMap) { 
            if (conns.size < 4) {
                ptsToRm.push(point)
            }
        }
        ptsToRm.map((v, i, a) => (rmPt(v, insMap)))
        delCount += ptsToRm.length;
        log("size: ", insMap.size, "deleted:", delCount);
        if (insMap.size == 10) {log(insMap)}
    }
    return insMap
}

log(recRmEdge(getConnMap(exIns)).keys().next().value);
log(iterRmEdge(getConnMap(exIns)).keys().next().value);

log(iterRmEdge(getConnMap(readInputFile())).keys().next().value);
assert(iterRmEdge(getConnMap(readInputFile())).keys().next().value == 849);

log(iterRmEdge(getConnMap(fiveByFive)));
const fFBMap = getConnMap(fiveByFive);

const known1 = new Map<Number, Number[]>;
known1.set(12, [2, 3]);
known1.set(9,  [4, 2]);
known1.set(23, [3, 5]);
log(known1);


// // depth first search to find the route, will this recurse too deep?
// function recurSearch(visited: Set<number>, connMap:  Map<number, Set<number>>, cur: number, target:number, routes: number[][]): number[][] {
//     for (const next of connMap.get(cur)) {
//         if (visited.has(next)) {
//             continue;
//         }
//         else if (next == target) {
//             return 

//         }
//         else {
//             routes = recurSearch(visited, connMap, next, target, routes)
//         }
//     }
//     return routes
// }

// function findPaths(connMap:  Map<number, Set<number>>, start: number, target: number,): number[][] {
//     const visited = new Set<number>();
//     const routes: number[][]= [[]];
//     const route = recurSearch(visited, connMap, start, target)
// return route
// }

// findPaths(fFBMap, 12, 23);

function buildGrids(insMap:  Map<number, Set<number>>): number[][][] {
    const grid = [[]]

    // find corners
    const corners: number[]= [];
    for (const [point, conns] of insMap) {
        if (conns.size == 2) {
            corners.push(point)
        }
    }
    // build a map from each corner
    for (const corner of corners) {
        const visited = new Set<number>();
        
        // "top" row
        
        const cConns = insMap.get(corner)
        grid[0].push(corner)
        visited.add(corner)
        let next = [...cConns][0];
        log("corner", corner, "next", next)
        let nextRowStart = [...cConns][1];
        log("corner", corner, "next", next, "nextRowStart", nextRowStart)
        log(corner, next)
        
        while (insMap.get(next).size ==3 ) {
            grid[0].push(next)
            visited.add(next)
            const nextConns = insMap.get(next);
            log("next", next, "nextConns", nextConns)
            for (const nextNext of nextConns) {
                log("visited", visited)
                log("nextNext", nextNext, "!visited.has(nextNext)", !visited.has(nextNext), "insMap.get(nextNext)", insMap.get(nextNext))
                if (!visited.has(nextNext) && insMap.get(nextNext).size < 4) {

                    log("nextNext", nextNext)
                    next = nextNext;
                    break;
                }
            }
            
            
        }  
        // and in end of row
        grid[0].push(next)
        visited.add(next)

        log("middle rows", "grid", grid)
        // middle rows
        next = nextRowStart;
        let endFound = false;
        grid[1] = []
        while (!endFound) {
            grid[1].push(next)
            visited.add(next)
            const nextConns = insMap.get(next);
            log("next", next, "nextConns", nextConns)
            for (const nextNext of nextConns) {
                log("visited", visited);
                log("nextNext", nextNext, 
                    // "!visited.has(nextNext)", !visited.has(nextNext), 
                    "insMap.get(nextNext)", insMap.get(nextNext),
                    "insMap.get(nextNext).intersection(visited).length", insMap.get(nextNext).intersection(visited).size
                );
                if (!visited.has(nextNext) && insMap.get(nextNext).intersection(visited).size == 2) {
                    log('FOUND IT', nextNext)
                    next = nextNext;
        
                    if (insMap.get(nextNext).size < 4) {
                        log("hit the end", nextNext);
                        next = nextNext;
                        endFound = true;
                        break;
                    }
                }
            } 
        }
    break;
    }
    log("grid", grid)
    return grid
}

function findCorners(map:  Map<number, Set<number>>): number[] {
    const corners: number[]= [];
    for (const [point, conns] of map) {
        if (conns.size == 2) {
            corners.push(point)
        }
    }
    return corners
}

interface NextResult {
  endOfRow: boolean;
  curr: number;
}

function getNext(map:  Map<number, Set<number>>, visited: Set<number>, curr: number): NextResult {
    let endOfRow: boolean = false;
    visited.add(curr);

//   1. haven't been there yet
//   2. most connections to where we've been already
// End of row can be detected as we transition from 4 to 3 connections or 3 to 2 (latter being end a corner too)
    
    const candidates = map.get(curr).difference(visited);
    // log("visited", visited, "curr", curr, "candidates", candidates)
    const next = [...candidates].reduce((min, can) =>
        (map.get(can).intersection(visited).size) > (map.get(min).intersection(visited).size) ? can : min);


    curr = next;
    visited.add(curr)
    if (map.get(next).difference(visited).size == 1) {
    log("end of row!", "next", next, "map.get(next)", map.get(next), 
    "map.get(next).difference(visited)", map.get(next).difference(visited), 
    "map.get(next).intersection(visited)", map.get(next).intersection(visited))
    endOfRow = true;
    }

    return {
        endOfRow: endOfRow,
        curr: curr
    }
}

function buildGrid(map:  Map<number, Set<number>>, corner: number) {
    const grid: number[][] = [[]];
    const visited = new Set<number>();

    // first time we need to force a direction:
    let startOfPrevRow = corner;
    let row: number[] = [];
    row.push(corner);
    visited.add(corner);
    let curr = [...map.get(corner)][0];
    row.push(curr);
    visited.add(curr);

    let endOfGrid = false;
    while (endOfGrid == false) {
        // find rest of the row
        let endOfRow = false;
        while (endOfRow == false) {
            ({endOfRow, curr} = getNext(map, visited, curr));
            // log("whileloop", "endOfRow", endOfRow, "curr", curr)
            row.push(curr)
        }
        grid.push(row)
        row = new Array<number>();
        ({endOfRow, curr} = getNext(map, visited, startOfPrevRow));
        startOfPrevRow = curr;
        row.push(curr)
        log("grid", grid)
        // logic to find start of next row and set rowStart
        // startOfRow = 
    }
        

    return grid
}

// find the grid
// start at a corner
// pick a direction
// now we have 2 points in grid
// remember start of row point
// for each row, next point is selected this priority order:
//   1. haven't been there yet
//   2. fewest other connections (this favors edges / corners
//   3. connection to where we've alredy been
// End of row can be detected as we transition from 4 to 3 connections or 3 to 2 (latter being end a corner too)
// repeat for the next row, finding next row from remembered start of row
function buildGrids2(map:  Map<number, Set<number>>): number[][][] {
    const grids = [[[]]]
    const corners: number[] = findCorners(map);
    for (const corner of corners) {
        log(buildGrid(map, corner));
    }
    return grids
}



log(buildGrids2(fFBMap));
