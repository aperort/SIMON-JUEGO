import { UI } from './UI.js';
import { btn } from './UI.js';
import { mensaje } from './UI.js';

UI.init(
    [
        {
            id: "pulsador1",
        },
        {
            id: "pulsador2",
        },
        {
            id: "pulsador3",
        },
        {
            id: "pulsador4",
        }
    ]
);

btn.addEventListener("click", () => {
    UI.setList([1,1,1,3,2,1,0,0]);
    UI.nextElement2();
    mensaje.innerHTML = "Has comenzado a jugar";
    console.log(UI.isBusy());
});







