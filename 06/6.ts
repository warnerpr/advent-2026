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

log(recRmEdge(getConnMap(exIns)).keys().next().value)
log(iterRmEdge(getConnMap(exIns)).keys().next().value)

log(iterRmEdge(getConnMap(readInputFile())).keys().next().value)
assert(iterRmEdge(getConnMap(readInputFile())).keys().next().value == 849)

