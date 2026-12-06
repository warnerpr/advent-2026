// Example 
// [9] [*9] [/2] [1->9] [oct] [bksp]
// Starting from 0, you could obtain the following numbers with at most three button presses (where each number is followed by an example method to obtain it):

// 0: (no buttons pushed)
// 1: [9][oct][bksp]
// 2: [9][/2][/2]
// 4: [9][/2]
// 5: [9][oct][/2]
// 8: [9][*9][bksp]
// 9: [9]
// 11: [9][oct]
// 13: [9][oct][oct]
// 36: [9][/2][*9]
// 40: [9][*9][/2]
// 49: [9][9][/2]
// 81: [9][*9]
// 89: [9][*9][1->9]
// 99: [9][9]
// 119: [9][oct][9]
// 121: [9][*9][oct]
// 143: [9][9][oct]
// 729: [9][*9][*9]
// 819: [9][*9][9]
// 891: [9][9][*9]
// 999: [9][9][9]
// The sum of all of these numbers (counting each distinct number only once) is 4268.

// Puzzle:
// [oct] [*5] [bksp] [1->9] [6] [*7] [0->7] [/3] [1]
//

const testVectors: { input: string[]; expected: number }[] = [
  { input: [], expected: 0 },
  { input: ["9", "oct", "bksp"], expected: 1 },
  { input: ["9", "/2", "/2"], expected: 2 },
  { input: ["9", "/2"], expected: 4 },
  { input: ["9", "oct", "/2"], expected: 5 },
  { input: ["9", "*9", "bksp"], expected: 8 },
  { input: ["9"], expected: 9 },
  { input: ["9", "oct"], expected: 11 },
  { input: ["9", "oct", "oct"], expected: 13 },
  { input: ["9", "/2", "*9"], expected: 36 },
  { input: ["9", "*9", "/2"], expected: 40 },
  { input: ["9", "9", "/2"], expected: 49 },
  { input: ["9", "*9"], expected: 81 },
  { input: ["9", "*9", "1->9"], expected: 89 },
  { input: ["9", "9"], expected: 99 },
  { input: ["9", "oct", "9"], expected: 119 },
  { input: ["9", "*9", "oct"], expected: 121 },
  { input: ["9", "9", "oct"], expected: 143 },
  { input: ["9", "*9", "*9"], expected: 729 },
  { input: ["9", "*9", "9"], expected: 819 },
  { input: ["9", "9", "*9"], expected: 891 },
  { input: ["9", "9", "9"], expected: 999 },
];

const log = console.log.bind(console);
const assert = console.assert.bind(console);

// from Google Search / Gemini, are arrays equal
const aE = <T>(a: T[], b: T[]): boolean => {
  return a.length === b.length && a.every((val, index) => val === b[index]);
};

// const dispToNum = (disp: number[]): number => parseInt(disp.join(""));
// const numToDisp = (num: number): number[] =>String(num).split("").reduce<number[]>((acc, cur) => {
//   acc.push(Number(cur));
//   return acc;
// }, []);

type ButtonFunction = (button: string, display: number) => number;

// [A]: When pressed, appends A to the displayed value. 
// (If the displayed value was 0, it is replaced with A instead.) 
// So, if the screen currently shows 0, pushing [3] once would change the value to 3, 
// and pushing it a second time would change the value to 33.
function bNumber(button: string, display: number): number {
    if (display != 0) {
        display = display * 10;
    }
    display = display + parseInt(button)
    return display;
}

assert(bNumber("9", 0) ==9);
assert(bNumber("9", 8) == 89);

// [*A]: When pressed, multiplies the displayed value by A. 
// If the screen currently shows 0, pushing [*11] once would leave the value as 0; 
// if the screen currently shows 123, pushing [*11] would change the value to 1353.
function bMult(button: string, display: number): number {
    const y = parseInt(button.slice(1));
    return display * y
}
assert(bMult("*2", 2) == 4), "bMult failed for *2, 2";
assert(bMult("*1", 2) == 2), "bMult failed for *1, 2";
assert(bMult("*2", 0) == 0), "bMult failed for *2, 0";
assert(bMult("*0", 2) == 0), "bMult failed for *0, 2";
assert(bMult("*0", 0) == 0), "bMult failed for *0, 0";
assert(bMult("*2", 22) == 44, "bMult failed for *2, 22");


// [/A]: When pressed, divides the displayed value by A, rounded down. 
// If the screen currently shows 118, pushing [/7] would change the value to 16; 
// pushing [/7] again would change the value to 2.
function bDiv(button: string, display: number): number {
    const y = parseInt(button.slice(1));
    return Math.trunc(display / y)
}
assert(bDiv("/2", 4) == 2, "bDiv failed for /2, 4");
assert(bDiv("/2", 5) == 2, "bDiv failed for /2, 5");
assert(bDiv("/1", 5) == 5, "bDiv failed for /1, 5");
assert(bDiv("/7", 118) == 16, "bDiv failed for /7, 118");
assert(bDiv("/2", 0) == 0, "bDiv failed for /2, 0");

// [A->B]: When pressed, replaces all instances of A in the displayed value with B. 
// If the screen currently shows 101, pushing [1->8] would change the value to 808. 
// If the screen currently shows 0, pushing [0->8] would change the value to 8.
function bSwap(button: string, display: number): number {
    const chunks = button.split("->");
    const a = parseInt(chunks[0]);
    const b = parseInt(chunks[1]);
    display = parseInt(String(display).replaceAll(a, b))
    return display
}
assert(bSwap("1->8", 101) == 808, "bSwap failed for 1->8, 101");
assert(bSwap("1->8", 1) == 8, "bSwap failed for 1->8, 1");
assert(bSwap("1->8", 505) == 505, "bSwap failed for 1->8, 505");
assert(bSwap("1->8", 0) == 0, "bSwap failed for 1->8, 0");
assert(bSwap("0->8", 0) == 8, "bSwap failed for 0->8, 0");
assert(bSwap("1->8", 81) == 88, "bSwap failed for 1->8, 81");


// [oct]: When pressed, replaces the displayed value with the digits of its octal representation. 
// If the screen currently shows 123, pushing [oct] would change the value to 173; 
// pushing [oct] a second time would change the value to 255.
function bOct(button: string, display: number): number {
    return parseInt(display.toString(8))
}
assert(bOct("oct", 123) == 173, "bOct failed for oct, 123");
assert(bOct("oct", 173) == 255, "bOct failed for oct, 173");
assert(bOct("oct", 0) == 0, "bOct failed for oct, 0");

// [bksp]: When pressed, removes the rightmost digit of the displayed value. 
// (If the displayed value only had one digit, the value becomes 0 instead.) 
// If the screen currently shows 26, pushing [bksp] would change the value to 2; 
// pushing [bksp] a second time would change the value to 0, 
// and pushing [bksp] again would leave the value as 0.
function bBksp(button: string, display: number): number {
    return display < 10 ? 0 : Math.trunc(display / 10)
}
assert(bBksp("bksp", 123) == 12, "bBksp failed for bksp, 123");
assert(bBksp("bksp", 1) == 0, "bBksp failed for bksp, 1");
assert(bBksp("bksp", 0) == 0, "bBksp failed for bksp, 0");


// Rather than call you every time they want to cook something in the microwave, 
// the Elves would like to know every number that they can reach with at most three 
// button presses (starting from the screen displaying 0).





function getButtonFunc(button: string): ButtonFunction {
    let buttFunc: ButtonFunction = bNumber;
    if      (button[0] == "*") {buttFunc = bMult;}
    else if (button[0] == "/") {buttFunc = bDiv;}
    else if (button.slice(1,3) == "->") {buttFunc = bSwap;}
    else if (button == "oct") {buttFunc = bOct;}
    else if (button == "bksp") {buttFunc = bBksp;}

    return buttFunc
}

function findValueOfSequence(buttSeq: string[]): number {  
    let display = 0
    for (const button of buttSeq) {
        const buttFunc = getButtonFunc(button)
        let newDisplay = buttFunc(button, display)
        if (String(newDisplay).length <= 4) {
            // log(button, display, newDisplay)
            display = newDisplay
        }
    }
    return display;
}

for (const { input, expected } of testVectors) {
    let value: number = findValueOfSequence(input)
    assert(value == expected, `findValueOfSequence failed for ${input}, expected ${expected}, got ${value}`);
}

// Gemini gave me this since I was in a hurry
function* permutations<T>(items: T[], length: number = items.length): Generator<T[]> {
  if (length === 0) {
    yield [];
    return;
  }

  for (let i = 0; i < items.length; i++) {
    const current = items[i];
    // const remaining = [...items.slice(0, i), ...items.slice(i + 1)];

    // for (const perm of permutations(remaining, length - 1)) {
    for (const perm of permutations(items, length - 1)) {
      yield [current, ...perm];
    }
  }
}


function findAllValues(buttons: string, presses: number[]): number[] {
    const buttonA = buttons.replaceAll("[", "").replaceAll("]", "").split(" ");
    const allVals = new Set<number>();
    let val: number = 0;
    for (const numPresses of presses) {
        for (const perm of permutations(buttonA, numPresses)) {
            // log(buttonA, numPresses, perm)
            val = findValueOfSequence(perm);
            // console.log(perm, val); 
            allVals.add(val);       
        }
    }
    return [...allVals].sort((a, b) => a - b)
}

function sum(nums: number[]): number {
    return nums.reduce((acc, current) => acc + current, 0);
}

const example = "[9] [*9] [/2] [1->9] [oct] [bksp]"
log(findValueOfSequence(example.replaceAll("[", "").replaceAll("]", "").split(" ")))
log(sum(findAllValues(example, [3])));

const puzzlePartOne = "[oct] [*5] [bksp] [1->9] [6] [*7] [0->7] [/3] [1]"
log(sum(findAllValues(puzzlePartOne, [3])));
assert(sum(findAllValues(puzzlePartOne, [3])) == 16122)

// had to cheat and look at reddit for the answer to part 2, my head just didn't see that approach...

function handlePress(button: string, oldVal: number): number {
    const buttFunc = getButtonFunc(button)
    return buttFunc(button, oldVal)
}

function recurFind(buttonA: string[], seenVals: Set<number>, oldVal: number = 0): void {
    for (const button of buttonA) {
        const val = handlePress(button, oldVal)
        if (seenVals.has(val)) {
            // log("already seen", val, "from", oldVal, "with button", button);
            continue;
        }
        else {
            if (String(val).length > 4) {
                // log("too long", val, "from", oldVal, "with button", button);
                continue // had to get Claude to remind me this should be continue not a return!
            }
            seenVals.add(val);
            // console.log("added", val, "from", oldVal, "with button", button, "GOING DEEPER");
            recurFind(buttonA, seenVals, val);       
        }
    }
}

function findAllValuesPartTwo(buttons: string): number {
    const buttonA = buttons.replaceAll("[", "").replaceAll("]", "").split(" ");
    const seenVals = new Set<number>();
    recurFind(buttonA, seenVals);
    log("found", seenVals.size, "values");    
    return sum([...seenVals])
}

assert(35332647 == findAllValuesPartTwo(example));
assert(41730060 === findAllValuesPartTwo(puzzlePartOne));