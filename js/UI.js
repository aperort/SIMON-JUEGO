export const UI = {
    listButtons : [],
    list: [],
    busy: false,

    init(configButtons) {
        UI.listButtons = configButtons;
        UI.listButtons.forEach((element) => {
            document.getElementById(element.id).addEventListener("click", () => {
                console.log("Tecla pulsada del pulsador: ", element.id);
                console.log(element);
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


}

export const btn = document.getElementById("boton");
export const mensaje = document.getElementById("mensaje");