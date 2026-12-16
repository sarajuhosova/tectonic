import { PartialSolution } from '../solver/types'
import { Dimensions, Frame, Grid, Group, Position, Solution } from '../types'
import { equalPosition, north, west, south, east } from './position'
import { max } from './util'

export function dimensionsFromGrid(grid: Grid): Dimensions {
    const height = max(grid.map(g => max(g.map(p => p.row)))) + 1
    const width = max(grid.map(g => max(g.map(p => p.column)))) + 1

    return { height, width }
}

export function dimensionsFromSolution(solution: Solution): Dimensions {
    return { height: solution.length, width: solution[0].length }
}

// GROUP ----------------------------------------------

export function findGroup(position: Position, grid: Grid): Group | undefined {
    for (const group of grid) {
        if (group.some(p => equalPosition(position, p))) return group
    }
    return undefined
}

export function fromSameGroup(
    first: Position,
    second: Position,
    grid: Grid
): boolean {
    const group = findGroup(first, grid)
    return (!group) ? false : group.some(p => equalPosition(second, p))
}

// FRAME ----------------------------------------------

export function calculateFrame(position: Position, grid: Grid): Frame {
    const { height, width } = dimensionsFromGrid(grid)
    return {
        up:    position.row === 0            || !fromSameGroup(position, north(position), grid),
        left:  position.column === 0         || !fromSameGroup(position, west(position), grid),
        down:  position.row === height - 1   || !fromSameGroup(position, south(position), grid),
        right: position.column === width - 1 || !fromSameGroup(position, east(position), grid)
    }
}
