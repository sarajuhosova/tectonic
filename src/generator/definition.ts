import { deepCopyPositionMap } from '../helper/position'
import { isUnique } from '../helper/problem'
import { Grid, Definition } from '../types'

function reduceToMinimal(grid: Grid, definition: Definition, target: number) {
    for (var i = 0; i < definition.length; i++) {
        const removed = definition.pop()!

        if (isUnique({grid, definition})) {
            reduceToMinimal(grid, definition, target)

            if (definition.length < target) return
        }

        definition.unshift(removed)
    }
}

export default function generateDefinition(
    solved: Definition, grid: Grid, target: number = solved.length / 2
): Definition | undefined {
    const definition = deepCopyPositionMap(solved, n => n)
    reduceToMinimal(grid, definition, target)
    return definition
}
