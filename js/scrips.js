// solicitar nombre del jugador
let nombreJugador = prompt("Ingresá tu nombre:");

// si no escribe nada, se asigna uno por defecto
if (!nombreJugador) {
    nombreJugador = "Jugador";
}

// declaracion de variable, capturamos los elementos por su ID
const objetivo = document.getElementById("objetivo");
const pantalla = document.getElementById("pantalla");
const textoPuntos = document.getElementById("puntos");
const textoVidas = document.getElementById("vidas"); 
const marcador = document.getElementById("marcador"); // elemento para mostrar el nombre

// contadores
let puntos = 0;
let vidas = 3;

// mostrar nombre en el marcador
marcador.innerText = "Jugador: " + nombreJugador;

// Definicio de la funcion de movimientos 
function mover() {
    const x = Math.floor(Math.random() * (pantalla.offsetWidth - 100)); 
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - 100));

    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

// bucle de tiempo
setInterval(mover, 1000);

// contador de puntos
objetivo.addEventListener("click", function(evento) {

    evento.stopPropagation();
    puntos = puntos + 1;

    textoPuntos.innerText = puntos; 

    mover(); 
}); 

// contador de vidas
pantalla.addEventListener("click", function() {
    vidas = vidas - 1;
    textoVidas.innerText = vidas;

    if (vidas === 0) {
        alert("Game Over, " + nombreJugador + "! Has perdido todas tus vidas.");
        puntos = 0;
        vidas = 3;
        textoPuntos.innerText = puntos;
        textoVidas.innerText = vidas;
    }
});