import { Dimensions, Grid, Position } from '../types';

class GridFactory {
    dimensions: Dimensions
    unassigned: Position[] = []
    grid: Grid

    constructor(dimensions: Dimensions) {
        this.dimensions = dimensions
        for (let row = 0; row < dimensions.height; row++) {
            for (let column = 0; column < dimensions.width; column++) {
                this.unassigned.push({ row, column })
            }
        }
        this.grid = []
    }

    isDone(): boolean {
        return this.unassigned.length <= 0
    }

    getNextUnassigned(): Position {
        this.unassigned.sort((a, b) => {
            return 0
        })
        return this.unassigned[0]
    }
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
    // const factory = new GridFactory(dimensions)

    // while (!factory.isDone()) {

    // }

    // return factory.grid
}
