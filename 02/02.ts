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