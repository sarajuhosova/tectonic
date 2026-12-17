import play from './play';
import { getTectonicTable } from './play/reactions/getters';
import { getDimensions, updateDimension } from './play/settings/dimensions';

document.getElementById('height')?.addEventListener('change', () => {
    updateDimension('height')
})

document.getElementById('width')?.addEventListener('change', () => {
    updateDimension('width')
})

document.getElementById('new-game')?.addEventListener('click', () => {
    getTectonicTable()!.innerHTML = ''
    play(getDimensions())
})
