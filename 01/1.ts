// find the 3 most common IDs in the `input_1.txt` file
// cat 01/input_1.txt | sort -n | uniq -c | sort -n | tail -n 3
// but my goal is to learn JS, so here we go!

import { readFileSync } from "node:fs";

const fname: string = "input_1.txt";
const content: string = readFileSync(fname, "utf-8");
const lines: string[] = content.trim().split("\n");
const containerIds: number[] = lines.map((line) => parseInt(line.trim(), 10));
const containerMap = new Map<number, number>();

for (const containerId of containerIds){
    const count = containerMap.get(containerId) ?? 0;
    containerMap.set(containerId, count + 1);
}

type Sorter = (a: number[], b: number[]) => number;

function sortOnVal(a: number[], b: number[]): number {
    return b[1] - a[1];
}

function reverseSortOnVal(a: number[], b: number[]): number {
    return a[1] - b[1];
}

const sortMethods: Sorter[] = [sortOnVal, reverseSortOnVal]

for (const sortMethod of sortMethods){
    const product: number = [...containerMap]
        .sort(sortMethod)
        .slice(0, 3)
        .map((a) => a[0])
        .reduce((acc, cur) => acc * cur, 1)
    console.log(product)
}

