import { UI } from './UI.js';
import { btn } from './UI.js';
import { mensaje } from './UI.js';
import { Simon } from './simon.js';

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


const simon = new Simon();
btn.addEventListener("click", () => {
    simon.init();
});







