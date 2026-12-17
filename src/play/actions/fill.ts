import { Classes } from "../constants"
import end from "../reactions/end"
import { getSelectedTile } from "../reactions/getters"
import { checkInput, solved, fillOne } from "../reactions/state"
import { getCellPosition } from "../util"

export default function onNumberInput(num: number) {
    const selected = getSelectedTile()

    if (!selected || selected.classList.contains(Classes.TILE.FILLED)) return

    if (checkInput(num, getCellPosition(selected))) {
        selected.appendChild(document.createTextNode(`${num}`));
        selected.classList.add(Classes.TILE.FILLED)
        
        fillOne()

        if (solved()) end()
    } else {
        selected.classList.add(Classes.TILE.ERROR)
    }
}
