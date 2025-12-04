import { UI } from './UI.js';
import { btn } from './UI.js';
import { mensaje } from './UI.js';

class Simon {

    constructor(tipoEstado) {
        this.tipoEstado = tipoEstado;
    }

    init() {
        UI.setList([]);
        btn.innerHTML = "Reiniciar ronda";
        this.tipoEstado = true;
        this.rondaNueva();
        mensaje.innerHTML = "Has comenzado a jugar";   
        UI.nextElement2();     
    }


    rondaNueva() {
        const numeroAleatorio = Math.floor(Math.random() * 4);

        if(this.tipoEstado === true){
            if (UI.list.length > 0) UI.setList([...UI.list, numeroAleatorio]);
            else UI.setList([numeroAleatorio]);
        }else{
            mensaje.innerHTML = "Has perdido";
            UI.setList([]);
        }
    }

    turnoJugador() {
        for (const element of UI.list) {
            
        }
    }

}

export {Simon};
