import anime from 'https://cdn.jsdelivr.net/npm/animejs@3.2.1/lib/anime.es.js';


export const UI = {
    listButtons : [],
    list: [],
    busy: false,

    init(configButtons, comprobarClicks) {
        UI.listButtons = configButtons;
        UI.listButtons.forEach((element) => {
            document.getElementById(element.id).addEventListener("click", () => {
                console.log("Tecla pulsada del pulsador: ", element.id);

                if (UI.busy === false)  comprobarClicks(element.tecla);
                else mensaje.innerHTML = "No es tu turno todavía";
                
            });
        });
    },

    setList: (list) => {
        UI.list = list;
    },


    isBusy: ()=> {
        return UI.busy;
    },

    nextElement2: async () =>{
        if (UI.list.length > 0) {
            UI.busy = true;
            mensaje.innerHTML = "Haciedo la secuencia";

            for (const element of UI.list) {
                const colorPulsador = document.getElementById(UI.listButtons[element].id).style.backgroundColor;
                await UI.cTrasparente(UI.listButtons[element]);
                await UI.cOriginal(UI.listButtons[element], colorPulsador);
                console.log("Se  ha ejecutado el número", element);
            };
            UI.busy = false;
            mensaje.innerHTML  = "Tu turno";

        }else {
            mensaje.innerHTML = "No hay lista disponible";
            UI.busy = false;
        }
    },

    cTrasparente(element) {
    let quitarColor = new Promise((resolve) => {
        anime({
            targets: document.getElementById(element.id),
            scale: 1.25,
            rotate: '0.25turn',
            duration: 250,
            easing: 'easeInOutQuad',
            complete: () => {
                resolve(true);
            }
        });
    });

    return quitarColor;
    
    },

    cOriginal(element, color) {
        let ponerColor = new Promise((resolve) => {
            anime({
                targets: document.getElementById(element.id),
                scale: 1,
                rotate: '0turn',
                duration: 250,
                easing: 'easeInOutQuad',
                complete: () => {
                    resolve(true);
                }
            });
        });

        return ponerColor;
    },

    ponerMensaje(esteMensaje) {
        mensaje.innerHTML = esteMensaje;
    },

    ponerMensajeBoton(mensaje) {
        btn.innerHTML = mensaje;
    }

}

export const btn = document.getElementById("boton");
export const mensaje = document.getElementById("mensaje");