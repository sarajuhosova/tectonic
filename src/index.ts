import play from './play';
import { getTectonicTable } from './play/reactions/getters';

document.getElementById('new-game')?.addEventListener('click', () => {
    getTectonicTable()!.innerHTML = ''
    play()
})
