import { UI } from './UI.js';
class Simon {

    constructor() {
        this.juegoActivo = false;
        this.indiceJugador = 0;
    }

    //Función para iniciar el juego
    init() {
        //La lista se pone a 0
        UI.setList([]);
        this.indiceJugador = 0;
        this.juegoActivo = true;
        UI.ponerMensajeBoton("Reiniciar ronda");
        UI.ponerMensaje("Has comenzado a jugar");
        //A UI.list le añadimos el primer número aleatorio
        this.rondaNueva();
        //Se ejecutará la función que realiza la animación de los botones
        UI.nextElement2();     
    }


    rondaNueva() {
        const numeroAleatorio = Math.floor(Math.random() * 4);

        UI.setList([...UI.list, numeroAleatorio]);
        
    }

    comprobarClicks(teclaPulsada) {
        //En el momento que está la juegoActivo a false, no se comprobarán más clicks
        if (this.juegoActivo === false) return;

        //loQueToca es el valor de la lista en la posición indiceJugador
        const loQueToca = UI.list[this.indiceJugador];

        if (teclaPulsada === loQueToca) {
            this.indiceJugador++;

            if (this.indiceJugador === UI.list.length){
                UI.busy = true;
                //Reiniciamos el índice del jugador
                this.indiceJugador = 0;

                setTimeout(() => {
                    //Añadimos un nuevo número aleatorio a la lista
                    this.rondaNueva();
                    //Y mostramos la secuencia otra vez
                    UI.nextElement2();
                },250);
            }
        }else {
            //Terminó el juego
            this.juegoActivo = false;
            UI.ponerMensaje("Has perdido. Pulsa el botón para iniciar una nueva partida");
            //La lista se pone a 0
            UI.setList([]); 
            //Reiniciamos el índice del jugador
            this.indiceJugador = 0;
            UI.ponerMensajeBoton("Jugar de nuevo");

            //Aún que else tenga código repetido del init, nos aseguramos de que el juego
            //se termine correctamente aún que no le des al botón
        }

    }

}

export {Simon};
