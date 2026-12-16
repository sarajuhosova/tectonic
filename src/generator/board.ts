import { equalPosition, getNeighbours, getSurroundingPositions } from '../helper/position';
import { shuffle } from '../helper/util';
import { Dimensions, Grid, Group, Position } from '../types';

export class GridFactory {
    readonly dimensions: Dimensions
    status: boolean[][] = []
    unassigned: number
    grid: Grid = []

    constructor(dimensions: Dimensions) {
        this.dimensions = dimensions
        this.status = new Array(dimensions.height)
            .fill(undefined)
            .map(() => new Array(dimensions.width).fill(false))
        this.unassigned = dimensions.height * dimensions.width
    }

    isDone(): boolean {
        return this.getUnassigned().length <= 0
    }

    getUnassignedNeighbours(p: Position): Position[] {
        return getNeighbours(p, this.dimensions)
            .filter(n => !this.status[n.row][n.column])
    }

    getUnassigned(): Position[] {
        const result = []
        for (let row = 0; row < this.status.length; row++) {
            for (let column = 0; column < this.status[0].length; column++) {
                if (!this.status[row][column]) result.push({ row, column })
            }
        }
        return result
    }

    getNextUnassigned(): Position | undefined {
        const unassigned = this.getUnassigned()

        if (unassigned.length <= 0) return undefined

        shuffle(unassigned)
        unassigned.sort((a, b) => {
            const x = this.getUnassignedNeighbours(a).length
            const y = this.getUnassignedNeighbours(b).length
            return (x < y) ? -1 : ((x > y) ? 1 : 0)
        })
        return unassigned[0]
    }

    assignGroup(group: Group) {
        this.grid.push(group)
        for (const position of group) {
            this.status[position.row][position.column] = true
        }
        this.unassigned = this.unassigned - group.length
    }

}

function getTargetSize(): number {
    // 1: 5%, 2 : 10%, 3 : 15%, 4 : 30%, 5 : 40%
    const chosen = Math.floor(Math.random() * 100);
    if (chosen < 5) return 1
    if (chosen < 15) return 2
    if (chosen < 30) return 3
    if (chosen < 60) return 4
    return 5
}

function makeGroup(factory: GridFactory): Group {
    const targetSize = getTargetSize()
    const group: Group = []

    let next = factory.getNextUnassigned()!
    const neighbours: Position[] = []
    group.push(next)
    while (group.length < targetSize) {
        const newNeighbours = factory.getUnassignedNeighbours(next)
            .filter(p => !neighbours.some(n => equalPosition(p, n))
                && !group.some(g => equalPosition(p, g)))
        neighbours.push(...newNeighbours)

        if (neighbours.length <= 0) break

        shuffle(neighbours)
        next = neighbours.shift()!
        group.push(next)
    }

    return group
}

export default function generateBoard(dimensions: Dimensions): Grid {
    const factory = new GridFactory(dimensions)

    while (!factory.isDone()) {
        const group = makeGroup(factory)
        factory.assignGroup(group)
    }

    return factory.grid
}
