import { UI } from './UI.js';
import { btn } from './UI.js';
import { Simon } from './Simon.js';


// --- INICIO CÓDIGO DE VOZ ---

// 1. Configuración de la API (Tu código original + ajustes)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const SpeechGrammarList = window.SpeechGrammarList || window.webkitSpeechGrammarList;

const colors = [ 'rojo' , 'verde' , 'amarillo', 'azul'];
const grammar = '#JSGF V1.0; grammar colors; public <color> = ' + colors.join(' | ') + ' ;';

const recognition = new SpeechRecognition();
const speechRecognitionList = new SpeechGrammarList();
speechRecognitionList.addFromString(grammar, 1);

recognition.grammars = speechRecognitionList;
recognition.continuous = true; // IMPORTANTE: Para que siga escuchando después de la primera palabra
recognition.lang = 'es-ES';
recognition.interimResults = false;
recognition.maxAlternatives = 1;

// 2. Mapeo: Traducir "Palabra" a "Número" (Ajusta los números según el orden de tus botones)
const mapaColores = {
    'rojo': 0,
    'verde': 1,
    'amarillo': 2,
    'azul': 3
};

// 3. Qué hacer cuando se detecta voz
const esperar = (ms) => new Promise(resolve => setTimeout(resolve, ms));

recognition.onresult = async (event) => { // <--- OJO: Añadimos 'async' aquí
    const ultimoIndice = event.results.length - 1;
    const fraseEscuchada = event.results[ultimoIndice][0].transcript;

    console.log('Frase:', fraseEscuchada);

    const palabras = fraseEscuchada.toLowerCase().trim().split(/\s+/);

    // Usamos un bucle for...of para poder usar 'await' (forEach no espera)
    for (const palabra of palabras) {
        const colorLimpio = palabra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");

        if (mapaColores.hasOwnProperty(colorLimpio)) {
            // Verificamos en CADA palabra si el juego sigue aceptando input
            if (!UI.isBusy()) {
                const teclaEquivalente = mapaColores[colorLimpio];
                
                // Ejecutamos el click
                simon.comprobarClicks(teclaEquivalente);
                
                // IMPORTANTE: Esperamos 600ms antes de procesar la siguiente palabra
                // Esto da tiempo al juego a "respirar" y procesar la jugada
                await esperar(600); 
            }
        }
    }
};

recognition.onerror = (event) => {
    console.error('Error de reconocimiento de voz:', event.error);
};

// --- FIN CÓDIGO DE VOZ ---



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
        
        try {
            recognition.start();
            console.log("Escucha activada");
        } catch (e) {
            console.log("El reconocimiento ya estaba activo");
        }
    } else {
        UI.ponerMensaje("Espera a que termina la secuencia para iniciar otra partida");
    }
});







