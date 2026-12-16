import { assert, describe, expect, it } from "vitest";
import generateBoard, { GridFactory } from "./board";
import { equalPosition } from "../helper/position";

describe("factory setup", () => {
    const dimensions = { height: 1, width: 2 }
    const factory = new GridFactory(dimensions)

    it("initialised", () => {
        expect(factory.dimensions).toBe(dimensions)
        expect(factory.unassigned).toBe(2)
        expect(factory.grid.length).toBe(0)
        expect(factory.status.length).toBe(1)
        expect(factory.status[0].length).toBe(2)
        expect(factory.status[0][0]).toBeFalsy()
        expect(factory.status[0][1]).toBeFalsy()
    })

    it("not done", () => {
        expect(factory.isDone()).toBeFalsy()
    })

    it("all unassigned", () => {
        const unassigned = factory.getUnassigned()
        expect(unassigned.length).toBe(2)
        expect(unassigned).toContainEqual({ row: 0, column: 0 })
        expect(unassigned).toContainEqual({ row: 0, column: 1 })
    })
})

describe("assignment", () => {
    it("1x2", () => {
        const dimensions = { height: 1, width: 2 }
        const factory = new GridFactory(dimensions)

        factory.assignGroup([{ row: 0, column: 0 }])

        expect(factory.dimensions).toBe(dimensions)
        expect(factory.unassigned).toBe(1)
        expect(factory.grid.length).toBe(1)
        expect(factory.status.length).toBe(1)
        expect(factory.status[0].length).toBe(2)
        expect(factory.status[0][0]).toBeTruthy()
        expect(factory.status[0][1]).toBeFalsy()

        const unassigned = factory.getUnassigned()
        expect(unassigned.length).toBe(1)
        expect(unassigned[0]).toEqual({ row: 0, column: 1 })
    })

    it("3x3", () => {
        const factory = new GridFactory({ height: 3, width: 3 })

        // +---+---+---+     +---+---+---+     +---+---+---+
        // |           |     | A   A |   |     | A   A |   |
        // +   +   +   +     +---+---+   +     +---+---+---+
        // |           | ==> |           | ==> |       | B |
        // +   +   +   +     +   +   +   +     +   +   +   +
        // |           |     |           |     |       | B |
        // +---+---+---+     +---+---+---+     +---+---+---+

        expect(factory.grid.length).toBe(0)
        expect(factory.status).toEqual([[false, false, false],
                                        [false, false, false],
                                        [false, false, false]])

        factory.assignGroup([{ row: 0, column: 0 }, { row: 0, column: 1 }])
        expect(factory.grid.length).toBe(1)
        expect(factory.grid[0]).toContainEqual({ row: 0, column: 0 })
        expect(factory.grid[0]).toContainEqual({ row: 0, column: 1 })
        expect(factory.status).toEqual([[true,  true,  false],
                                        [false, false, false],
                                        [false, false, false]])

        factory.assignGroup([{ row: 1, column: 2 }, { row: 2, column: 2 }])
        expect(factory.grid.length).toBe(2)
        expect(factory.grid[0]).toContainEqual({ row: 0, column: 0 })
        expect(factory.grid[0]).toContainEqual({ row: 0, column: 1 })
        expect(factory.grid[1]).toContainEqual({ row: 1, column: 2 })
        expect(factory.grid[1]).toContainEqual({ row: 2, column: 2 })
        expect(factory.status).toEqual([[true,  true,  false],
                                        [false, false, true ],
                                        [false, false, true ]])
    })
})


it("get next", () => {
    const dimensions = { height: 1, width: 3 }
    const factory = new GridFactory(dimensions)

    const next = factory.getNextUnassigned()

    expect(next).not.toEqual({ row: 0, column: 1 })
})

describe("get surronding unassigned", () => {

    it("1x3 if left is assign, only gets right", () => {
        const factory = new GridFactory({ height: 1, width: 3 })
        factory.assignGroup([{ row: 0, column: 0 }])

        const neighbours = factory.getUnassignedNeighbours({ row: 0, column: 1 })

        expect(neighbours.length).toBe(1)
        expect(neighbours[0]).toEqual({ row: 0, column: 2 })
    })

    it("3x3 gets only unassigned", () => {
        const factory = new GridFactory({ height: 3, width: 3 })
        factory.assignGroup([{ row: 0, column: 0 }, { row: 0, column: 1 }])
        factory.assignGroup([{ row: 1, column: 2 }, { row: 2, column: 2 }])

        // +---+---+---+     +---+---+---+
        // | A   A |   |     | A   A |   |
        // +---+---+---+     +---+---+---+
        // |       | B | ==> | N   X | B |
        // +   +   +   +     +   +   +   +
        // |       | B |     |     N | B |
        // +---+---+---+     +---+---+---+

        const neighbours = factory.getUnassignedNeighbours({ row: 1, column: 1 })

        expect(neighbours.length).toBe(2)
        expect(neighbours).toContainEqual({ row: 1, column: 0 })
        expect(neighbours).toContainEqual({ row: 2, column: 1 })
    })

})

describe("1x1", () => {
    it("has exactly one group", () => {
        const board = generateBoard({ height: 1, width: 1 })
        expect(board.length).toBe(1)
        expect(board[0].length).toBe(1)
        expect(board[0][0]).toEqual({ row: 0, column: 0 })
    })
})

describe("generate 4x5 board", () => {
    const dimensions = { height: 4, width: 5 }
    const board = generateBoard(dimensions)
    const groupSizes = board.map(g => g.length)

    it("doesn't have groups larger than 5", () => {
        for (const size of groupSizes) {
            assert(0 < size && size <= 5)
        }
    })
    
    it("has correct number of cells", () => {
        let num = 0
        for (const size of groupSizes) {
            num += size
        }
        expect(num).toBe(4 * 5)
    })

    it("has all cells in a group", () => {
        for (let row = 0; row < dimensions.height; row++) {
            for (let column = 0; column < dimensions.width; column++) {
                board.some(r => r.some(p => equalPosition(p, { row, column })))
            }
        }
    })
})
