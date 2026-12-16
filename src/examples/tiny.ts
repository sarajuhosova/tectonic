import { positionEntry } from '../helper/position';
import { Definition, Grid, Problem } from '../types';

/*
    TINY EXAMPLE

    +---+---+---+     +---+---+---+
    | 2   _ | _ |     | 2   4 | 2 |
    +   +   +   + ==> +   +   +   +
    | _   3 | 1 |     | 1   3 | 1 |
    +---+---+---+     +---+---+---+

*/

const grid: Grid = [
    [
        { row: 0, column: 0 },
        { row: 1, column: 0 },
        { row: 0, column: 1 },
        { row: 1, column: 1 }
    ],
    [
        { row: 0, column: 2 },
        { row: 1, column: 2 },
    ]
]

const definition: Definition = [
    positionEntry(0, 0, 2),
    positionEntry(1, 1, 3),
    positionEntry(1, 2, 1)
]

export const problem: Problem = { grid, definition }
