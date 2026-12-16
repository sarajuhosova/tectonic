import { Position, Solution } from '../types'
import { dimensionsFromSolution } from './board'
import { getByPosition, getSurroundingPositions } from './position'

export function getSurroundingEntries(position: Position, solution: Solution): number[] {
    return getSurroundingPositions(position, dimensionsFromSolution(solution))
        .map(p => getByPosition(p, solution).entry)
        .filter(e => e !== undefined)
        .map(e => e as number)
}
