import { Dimensions, Position, PositionEntry, PositionMap } from '../types'

// POSITION -------------------------------------------

export function equalPosition(first: Position, second: Position): boolean {
    return first.row === second.row && first.column === second.column
}

export function unify(first: Position[], second: Position[]): Position[] {
    const filtered = second.filter(({row, column}) => 
        !first.some(p => row === p.row && column === p.column)
    )
    return first.concat(filtered)
}

export function north(position: Position): Position {
    return { row: position.row - 1, column: position.column}
}

export function west(position: Position): Position {
    return { row: position.row, column: position.column - 1}
}

export function south(position: Position): Position {
    return { row: position.row + 1, column: position.column}
}

export function east(position: Position): Position {
    return { row: position.row, column: position.column + 1}
}

export function inBounds(position: Position, dimensions: Dimensions) {
    if (position.row < 0 || position.row >= dimensions.height) return false
    if (position.column < 0 || position.column >= dimensions.width) return false
    return true
}

export function getNeighbours(position: Position, dimensions: Dimensions): Position[] {    
    return [north(position), east(position), south(position), west(position)]
        .filter(p => inBounds(p, dimensions))
}

export function getSurroundingPositions(position: Position, dimensions: Dimensions): Position[] {
    const minRow = Math.max(position.row - 1, 0)
    const maxRow = Math.min(position.row + 1, dimensions.height - 1)
    const minCol = Math.max(position.column - 1, 0)
    const maxCol = Math.min(position.column + 1, dimensions.width - 1)
    
    const surrounding: Position[] = []

    for (var row = minRow; row <= maxRow; row++) {
        for (var column = minCol; column <= maxCol; column++) {
            if (!(row === position.row && column === position.column)) {
                surrounding.push({ row, column })
            }
        }
    }

    return surrounding
}

// POSITION MAP ---------------------------------------

export function positionEntry<T>(row: number, column: number, value: T): PositionEntry<T> {
    return { key: { row, column }, value }
}

export function getEntry<T>(position: Position, map: PositionMap<T>): PositionEntry<T> | undefined {
    for (const entry of map) {
        if (equalPosition(position, entry.key)) return entry
    }
    return undefined
}

export function findByPosition<T>(position: Position, map: PositionMap<T>): T | undefined {
    return getEntry(position, map)?.value
}

export function updateEntry<T>(position: Position, value: T, map: PositionMap<T>) {
    for (var i = 0; i < map.length; i++) {
        const { key } = map[i]
        if (equalPosition(position, key)) {
            map[i] = { key, value }
            return
        }
    }
    // if it wasn't present yet, add it
    map.push({ key: position, value })
}

export function sortByValue<T>(
    map: PositionMap<T>, 
    comparator: ((left: T, right: T) => number)
) {
    map.sort(({ value: left }, { value: right }) => comparator(left, right))
}

export function subsetPositionMap<T>(sub: PositionMap<T>, sup: PositionMap<T>): boolean {
    for (const { key, value } of sub) {
        const rightValue = findByPosition(key, sup)
        if (!rightValue || rightValue !== value) return false
    }

    return true
}

export function deepCopyPositionMap<T>(
    positionMap: PositionMap<T>,
    deepCopy: (value: T) => T
): PositionMap<T> {
    return positionMap.map(
        ({ key: { row, column}, value }) => 
            { return { key: { row, column }, value: deepCopy(value) } }
    )
}

// OTHER ----------------------------------------------

export function getByPosition<T>(position: Position, grid: T[][]): T {
    return grid[position.row][position.column]
}


