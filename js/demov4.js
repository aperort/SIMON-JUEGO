import { UI } from './UI.js';
import { btn } from './UI.js';
import { Simon } from './Simon.js';


// Preparamos el entorno
UI.init(
    //Definimos un id a los botones y un número de tecla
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

    //Función que comprobará cda click que se pulse
    (tecla) => {
        simon.comprobarClicks(tecla);
    }
);


//Una vez le des al botón, comenzará el juego
const simon = new Simon();
btn.addEventListener("click", () => {
    if (UI.busy === false){
        //Iniciamos el juego (juegoActivado = true e indiceJugador = 0)
        simon.init();
    }
});







