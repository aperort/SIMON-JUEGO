import { UI } from './UI.js';
class Simon {

    constructor() {
        this.juegoActivo = false;
        this.indiceJugador = 0;
    }

    init() {
        UI.setList([]);
        this.indiceJugador = 0;
        this.juegoActivo = true;
        UI.ponerMensajeBoton("Reiniciar ronda");
        UI.ponerMensaje("Has comenzado a jugar");
        this.rondaNueva();  
        UI.nextElement2();     
    }


    rondaNueva() {
        const numeroAleatorio = Math.floor(Math.random() * 4);

        UI.setList([...UI.list, numeroAleatorio]);
        
    }

    comprobarClicks(teclaPulsada) {
        if (this.juegoActivo === false) return;

        const loQueToca = UI.list[this.indiceJugador];

        if (teclaPulsada === loQueToca) {
            this.indiceJugador++;

            if (this.indiceJugador === UI.list.length){
                UI.busy = true;
                this.indiceJugador = 0;

                setTimeout(() => {
                    this.rondaNueva();
                    UI.nextElement2();
                },250);
            }
        }else {
            this.juegoActivo = false;
            UI.ponerMensaje("Has perdido. Pulsa el botón para iniciar una nueva partida");
            UI.setList([]); 
            this.indiceJugador = 0;
            UI.ponerMensajeBoton("Jugar de nuevo");
        }

    }

}

export {Simon};
