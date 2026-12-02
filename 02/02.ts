const program: string = "vbrvvbbvvrrbrgrgbvvvogobborbvbrggvvgrvbbvgbbbrrvbvbrgvvbrrbgbvbrovvvvoovvbvgorvvbvgbrbvbbrbrgrrrovvorbgrgbrvbvrrrvvvvrobbvrvborrrvbvrvvvorvrgbrbbbgvobbvvvgbobbggbggrrgbovogogvovogrogrvrgvbogbrgbgvorrboggvvvbvvggvvgggvbvorbrbvbvgbrrrvvbvbbgvvvbvbgbobgbgbvvrgroovrvbgbbrbrgbvvogvrrbgbbrvvvoorrrbbrgrgvggvvoovvgvogvbbgbvrvvvgrrbvbrovogbvvovgbgorbrggbrrbrvbrovbvvbrvorgvvrbgvvvoorbbgrvbbbrbrbbgvrrorvvrrbbbovgvrbvbrgbvbbvrvggrbovgbvvrvvvvovbvvorrrvvggogrbbvgbvovggbbgbrrvgrvvrrbovvrrbvvrvgvorobgvbobgrbggvvvbvgbggbrvvoovgbgvvrgrbvvvrrbborbbororvgvbbrrvvbbogrrvvbvobbrbbrvvbvvovvovbovbrbrgbgvbrgrvovvvvrgorrbgbbrgbbbbgrrbgrorrborvvbovovrbgogbgvbvbrrggrvbrbovrbvvrbrovgbgogvbovrrvrgbgrvvvrbggovbbbobbgogrvoovrgrrbobgvrbbbrvrbogbrrvbrovgggggbrovrbvvrbrrbgbvvbvorvbovgbgrgobobrobvvvgbggvboovrrvvbbbgbrvrbbvbbrbgrrbvvvbgvggoborvbbvboobgbbvbogbrrovoobbgvbrvgvborrgrrvvvbovovobrrbovgrvbrgvvgvvbovrgvobvrrvbrgbobbvvbbrgrorvrobbrbbvogbrvbbbvrgrovbvgvvoobobgogoogbbobggrbvrgvvrgbvvbvbgvbobroobobrbvrvbvrbgggovogvrgrbgrovrrvvbbgrrrgbvgrbobbv";

const route: string = "roygbv";

function nextStepDistance(start: string, target: string, route: string): number {
    // find the start in route
    // find distance to target
    // if we wrap we need to handle that, but version 1 we'll not wrap..
    const startIndex = route.indexOf(start);
    const targetIndex = route.indexOf(target);
    return startIndex < targetIndex ? (targetIndex - startIndex) : ((route.length - startIndex) + targetIndex);
}

const shortProgram: string = "ygr";

// Some simple tests
console.assert(nextStepDistance("r", "b", route) == 4)
console.assert(nextStepDistance("r", "o", route) == 1)
console.assert(nextStepDistance("r", "r", route) == 6)
console.assert(nextStepDistance("y", "o", route) == 5)

function overallDistance(program: string, route: string, initial: string = "r"): number {
    let accumulatedDistance: number = 0;
    let previous: string = initial;
    for (const current of program) {
        let distance: number = nextStepDistance(previous, current, route)
        // console.log([previous, current, route, distance])
        accumulatedDistance += distance
        previous = current
    }
    return accumulatedDistance
}

console.assert(overallDistance(shortProgram, route, "r") == 6)

console.log(overallDistance(program, route, "r"))

const shortPart2Program: string = "rybryb";

interface OptimizedStep {
    nextStep: string;
    remainingSteps: Map<string, number>;
}

function furthestNextStep(remainingSteps:  Map<string, number>, initial: string, route: string): OptimizedStep {
    const optionValues = new Map<string, number>();

    for (const option of remainingSteps.keys()) {
        const nextDistance: number = nextStepDistance(initial, option, route);
        optionValues.set(option, nextDistance);
    }

    // which one is largest
    const furthest: string = [...optionValues].sort((a,b) => (b[1] - a[1]))[0][0];

    remainingSteps.set(furthest, remainingSteps.get(furthest) - 1);
    // remove if we have exhausted
    if (remainingSteps.get(furthest) == 0) {
        remainingSteps.delete(furthest);
    }
    return {
        "nextStep": furthest,
        remainingSteps};
}

function optimizeSteps(programSteps: string): string {
    let remainingSteps = new Map<string, number>();
    let optimizedSteps: string = "";;
    // extract the count of each available step
    for (const step of programSteps) {
        const count = remainingSteps.get(step) ?? 0;
        remainingSteps.set(step, count + 1);
    }

    let previousStep: string = "r";
    let nextStep: string = "";

    while (remainingSteps.size) {
        ({nextStep, remainingSteps} = furthestNextStep(remainingSteps, previousStep, route));
        optimizedSteps += nextStep;
    }

    return optimizedSteps
}

// const rs1 = new Map<string, number> ([["r", 2], ["v", 3], ["g", 1]]);
// console.log(furthestNextStep(rs1, "r", route))
// const optimizedProgram = optimizeSteps(shortPart2Program);
const optimizedProgram = optimizeSteps(program);
// console.log(optimizedProgram)
const optimizedProgramLenth = overallDistance(optimizedProgram, route);
console.log(optimizedProgramLenth)

