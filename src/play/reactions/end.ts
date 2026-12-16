import { Classes } from "../constants";
import { getSelectedTile, getTectonicTable } from "./getters";

export default function end() {
    getTectonicTable()?.classList.add(Classes.TECTONIC.SOLVED)

    getSelectedTile()?.classList.remove(Classes.TILE.SELECTED)
}