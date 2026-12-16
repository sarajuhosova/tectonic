import { getSurroundingPositions } from '../helper/position';
import { Dimensions, Grid, Group, Position } from '../types';

class GridFactory {
    readonly dimensions: Dimensions
    status: boolean[][]
    unassigned: number
    grid: Grid

    constructor(dimensions: Dimensions) {
        this.dimensions = dimensions
        this.status = new Array(dimensions.height).fill(new Array(dimensions.width).fill(false))
        this.unassigned = dimensions.height * dimensions.width
        this.grid = []
    }

    isDone(): boolean {
        return this.unassigned <= 0
    }

    getSurroundingUnassigned(p: Position): Position[] {
        return getSurroundingPositions(p, this.dimensions)
            .filter(n => !this.status[n.row][n.column])
    }

    getUnassigned(): Position[] {
        const result = []
        for (let row = 0; row <= this.status.length; row++) {
            for (let column = 0; column <= this.status[0].length; column++) {
                if (!this.status[row][column]) result.push({ row, column })
            }
        }
        return result
    }

    getNextUnassigned(): Position {
        const unassigned = this.getUnassigned()
        unassigned.sort((a, b) => {
            const x = this.getSurroundingUnassigned(a).length
            const y = this.getSurroundingUnassigned(b).length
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

    let next = factory.getNextUnassigned()
    const neighbours: Position[] = []
    while (group.length < targetSize) {
        group.push(next)
        const newNeighbours = factory.getSurroundingUnassigned(next)
            .filter(n => !neighbours.includes(n) && !group.includes(n))
        neighbours.push(...newNeighbours)

        if (neighbours.length <= 0) break

        next = neighbours.shift()!
    }

    return group
}

function generateBoard2(dimensions: Dimensions): Grid {
    const factory = new GridFactory(dimensions)

    while (!factory.isDone()) {
        const group = makeGroup(factory)
        factory.assignGroup(group)
    }

    return factory.grid
}


export default function generateBoard(dimensions: Dimensions): Grid {
    return [
        [
            { row: 0, column: 0 },
            { row: 1, column: 0 },
            { row: 2, column: 0 },
            { row: 3, column: 0 }
        ],
        [
            { row: 0, column: 1 },
            { row: 1, column: 1 },
            { row: 2, column: 1 },
            { row: 3, column: 1 },
            { row: 3, column: 2 }
        ],
        [
            { row: 0, column: 2 },
            { row: 0, column: 3 }
        ],
        [
            { row: 1, column: 2 },
            { row: 1, column: 3 },
            { row: 0, column: 4 },
            { row: 1, column: 4 },
            { row: 2, column: 4 }
        ],
        [
            { row: 2, column: 2 },
            { row: 2, column: 3 },
            { row: 3, column: 3 },
            { row: 3, column: 4 }
        ]
    ]
}
