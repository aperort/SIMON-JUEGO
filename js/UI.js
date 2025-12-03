export const UI = {
    listButtons : [],
    list: [],
    busy: false,

    init(configButtons) {
        UI.listButtons = configButtons;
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
            mensaje.innerHTML  = "Tu turno";

            for (const element of UI.list) {
                clickCasilla(UI.listButtons[element], UI.listButtons.indexOf(UI.listButtons[element].id), element);
            }

        }else {
            mensaje.innerHTML = "No hay lista disponible";
            UI.busy = false;
        }
    },

        cTrasparente(element) {
        let quitarColor = new Promise((resolve) => {
            setTimeout(() => {
                document.getElementById(element.id).style.backgroundColor = 'transparent';
                resolve(true);
            },500);
        });

        return quitarColor;
        
    },

    cOriginal(element, color) {
        let ponerColor = new Promise((resolve) => {
            setTimeout(() => {
            document.getElementById(element.id).style.backgroundColor = color;
            resolve(true);
        },500);
        });

        return ponerColor;
    },

    clickCasilla (element, listaBotones, nLista) {
        const casilla = document.getElementById(element.id);
        casilla.addEventListener("click", () => {
            if (nElement != nLista){
                mensaje.innerHTML = "Has perdido";
            }
        });
    }

}

export const btn = document.getElementById("boton");
export const mensaje = document.getElementById("mensaje");