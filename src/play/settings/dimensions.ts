import { Dimensions } from "../../types"

function getDimension(dimension: string): number {
    return parseInt((document.getElementById(dimension) as HTMLInputElement).value)
}

export function updateDimension(dimension: string) {
    const value = getDimension(dimension)
    document.getElementById(`current-${dimension}`)!.innerHTML = '' + value
}

export function getDimensions(): Dimensions {
    return {
        height: getDimension('height'),
        width: getDimension('width')
    }
}
