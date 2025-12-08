import anime from 'https://cdn.jsdelivr.net/npm/animejs@3.2.1/lib/anime.es.js';


export const UI = {
    listButtons : [],
    list: [],
    busy: false,

    init(configButtons, comprobarClicks) {
        UI.listButtons = configButtons;
        UI.listButtons.forEach((element) => {
            //Añadimos un listener a cada botón
            document.getElementById(element.id).addEventListener("click", () => {
                console.log("Tecla pulsada del pulsador: ", element.id);

                //Si no está listo se ejecuta la función. Esta función estará en Simon.js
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
                //Ejecutamos estas dos funciones que son las que animan los botones
                await UI.cTrasparente(UI.listButtons[element]);
                await UI.cOriginal(UI.listButtons[element]);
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
            //Animación inicial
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

    cOriginal(element) {
        let ponerColor = new Promise((resolve) => {
            //Animación de vuelta a la normalidad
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