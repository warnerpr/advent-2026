// rgbrgbrgbr
// ?rv
// o??v???y
// ??bg?v??
// ??b?????
// ???


function checkMatch(chunks: string[]): string {
    // return matching chars or empty if not complete overlap 
    // chunks must be same length, OK if last one is shorter, just assuming this for now
    // TODO handle only "?" in a column
    let match = "";
    let index = 0;
    while (index < chunks[0].length) {
        // get the "column" if you will
        const codes = chunks.map((chunk: string) => (chunk[index] ?? "?"))
        // see if it's a match
        let uniqueCodes = codes.reduce(((acc: string, char: string) => {
            return acc.includes(char) ? acc : acc + char;
        }), "");
        // console.log(codes, uniqueCodes, uniqueCodes.length)
        
        if (uniqueCodes.length == 1) {match += uniqueCodes}
        else if (uniqueCodes.length == 2 && uniqueCodes.includes("?")) {match += uniqueCodes.replace("?", "")}
        else {return ""}
        index += 1;
    }
    return match
}

const chunks1 = ["rgb", "rgb", "rg?"]
const chunks2 = ["rgb", "rgb", "r"]
const chunks3 = ["rgb", "rgb", "rg?"]
const chunks4 = ["r?b", "r?b", "r??"]
const chunks5 = ["ryogbiv"]
console.assert(checkMatch(chunks1) == "rgb")
console.assert(checkMatch(chunks2) == "rgb")
console.assert(checkMatch(chunks3) == "rgb")
console.assert(checkMatch(chunks4) == "r?b")
console.assert(checkMatch(chunks5) == "ryogbiv") 

function splitString(input: string, length: number): string[] {
    const chunks: string[] = [];
    let index = 0;
    while (index < input.length) {
        chunks.push(input.slice(index, index + length))
        index += length
    }
    return chunks
}

function findShortestMatch(barcode: string): string {
    let shortestMatch = "";
    let chunkSize = 1;
    while (chunkSize <= barcode.length) {
        let chunks = splitString(barcode, chunkSize)
        // console.log(chunks)
        let match = checkMatch(chunks);
        // console.log(match)
        if (match.length) {
            return match.replaceAll("?", "g");
        }

        chunkSize += 1;
    }
    return shortestMatch
}

function minInstructions(barcode: string): number {
    const shortestMatch = findShortestMatch(barcode);
    const len = shortestMatch.length
    // console.log(barcode, shortestMatch, len)
    return len
}

// console.log(splitString("rgbrgbrgbr", 3))
// console.log(findShortestMatch("rgbrgbrgbr"));
// console.log(findShortestMatch("?rv"));
// console.log(findShortestMatch("o??v???y"));
// console.log(findShortestMatch("??b?????"));
// console.log(findShortestMatch("???"));

console.assert(minInstructions("rgbrgbrgbr") == 3);
console.assert(minInstructions("?rv") == 2);
console.assert(minInstructions("o??v???y") == 5);
console.assert(minInstructions("??b?????") == 1);
console.assert(minInstructions("??bg?v??") == 4);
console.assert(minInstructions("???") == 1);
console.assert(minInstructions("gvy??o") == 6);

import { readFileSync } from "node:fs";

// open file
function readInputFile(fname: string = "input.txt"): string {
    
    return readFileSync(fname, "utf-8"); 
}

function processBarCodeContent(infcontent: string): number {;
    const lines = infcontent.trim().split("\n");
    const totalCount = lines.reduce((cnt, line) => cnt + minInstructions(line), 0);
    return totalCount
}

const allExamples = 
`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

// console.log(processBarCodeContent(allExamples))
// console.assert(processBarCodeContent(allExamples) == 16)

const challenge1Content = readInputFile()
console.log(processBarCodeContent(challenge1Content))
console.assert(processBarCodeContent(challenge1Content) == 7928)

// part 2
// rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r
// 16
// will this explode RAM or CPU? EDIT: apparently not, it just worked, I guess I missed some shortcut or just had a good algorithm?

const test1 = "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r";
console.assert(processBarCodeContent(test1) == 16)
const challenge2Content = challenge1Content.replaceAll("\n", "")
console.log(challenge2Content.length)
console.log(processBarCodeContent(challenge2Content))
console.assert(processBarCodeContent(challenge2Content) == 1844)
