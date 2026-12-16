import solve from '../solver';
import fromProblem from '../solver/converter/fromProblem';
import { getDefinition } from '../solver/converter/toProblem';
import { Dimensions, Game, Problem } from '../types';
import generateBoard from './board';
import generateDefinition from './definition';

export default function generate(dimensions: Dimensions): Game {
    var grid = undefined
    var definition = undefined
    var solution = undefined
    while (!definition) {
        grid = generateBoard(dimensions)
        solution = solve({ grid, definition: [] })
        if (!solution) continue
        definition = generateDefinition(getDefinition(solution), grid)
    }

    const problem: Problem = { grid: grid!, definition }

    return { start: fromProblem(problem).tiles, solution: solution! }
}
