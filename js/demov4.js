import { UI } from './UI.js';
import { btn } from './UI.js';
import { Simon } from './Simon.js';


UI.init(
    [
        {
            id: "pulsador1",
            tecla: 0
        },
        {
            id: "pulsador2",
            tecla: 1
        },
        {
            id: "pulsador3",
            tecla: 2
        },
        {
            id: "pulsador4",
            tecla: 3
        }
    ],

    (tecla) => {
        simon.comprobarClicks(tecla);
    }
);


const simon = new Simon();
btn.addEventListener("click", () => {
    if (UI.busy === false){
        simon.init();
    }
});







