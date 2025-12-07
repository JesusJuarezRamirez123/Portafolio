const imagenesRuta = 'imagenes/';
const totalImagenes = 16;
const totalPares = 16;

let juegoIniciado = false;
let aciertosActuales = 0;
let cartasVolteadas = [];
let bloqueado = false;
let tableroNumeros = [];

const tablero = document.getElementById('tablero');
const displayAciertos = document.getElementById('aciertos');
const btnEmpezar = document.getElementById('btnEmpezar');
const btnDetener = document.getElementById('btnDetener');
const btnReiniciar = document.getElementById('btnReiniciar');

window.addEventListener('load', inicializarTablero);

btnEmpezar.addEventListener('click', empezarJuego);
btnDetener.addEventListener('click', detenerJuego);
btnReiniciar.addEventListener('click', reiniciarJuego);

function inicializarTablero() {
    tableroNumeros = generarNumeros();
    tablero.innerHTML = '';
    
    tableroNumeros.forEach((numero, index) => {
        const carta = document.createElement('div');
        carta.className = 'carta';
        carta.dataset.index = index;
        carta.dataset.valor = numero;
        carta.style.backgroundImage = `url('${imagenesRuta}img${numero}.png')`;
        carta.addEventListener('click', () => voltearCarta(index));
        tablero.appendChild(carta);
    });
}

function generarNumeros() {
    const numeros = [];
    
    for (let i = 1; i <= totalImagenes; i++) {
        numeros.push(i, i);
    }
    
    for (let i = numeros.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numeros[i], numeros[j]] = [numeros[j], numeros[i]];
    }
    
    return numeros;
}

function voltearCarta(index) {
    if (!juegoIniciado || bloqueado) return;
    
    const carta = tablero.children[index];
    
    if (carta.classList.contains('volteada') || carta.classList.contains('encontrada')) {
        return;
    }
    
    carta.classList.add('volteada');
    cartasVolteadas.push(index);
    
    if (cartasVolteadas.length === 2) {
        bloqueado = true;
        verificarPareja();
    }
}

function verificarPareja() {
    const [index1, index2] = cartasVolteadas;
    const carta1 = tablero.children[index1];
    const carta2 = tablero.children[index2];
    const valor1 = parseInt(carta1.dataset.valor);
    const valor2 = parseInt(carta2.dataset.valor);
    
    setTimeout(() => {
        if (valor1 === valor2) {
            carta1.classList.add('encontrada');
            carta2.classList.add('encontrada');
            aciertosActuales++;
            displayAciertos.textContent = aciertosActuales;
            
            if (aciertosActuales === totalPares) {
                setTimeout(() => {
                    alert('¡Felicidades! Has ganado');
                    detenerJuego();
                }, 300);
            }
        } else {
            carta1.classList.remove('volteada');
            carta2.classList.remove('volteada');
        }
        
        cartasVolteadas = [];
        bloqueado = false;
    }, 700);
}

function empezarJuego() {
    juegoIniciado = true;
    btnEmpezar.disabled = true;
    btnDetener.disabled = false;
}

function detenerJuego() {
    juegoIniciado = false;
    btnEmpezar.disabled = false;
    btnDetener.disabled = true;
}

function reiniciarJuego() {
    aciertosActuales = 0;
    cartasVolteadas = [];
    bloqueado = false;
    juegoIniciado = false;
    displayAciertos.textContent = '0';
    btnEmpezar.disabled = false;
    btnDetener.disabled = true;
    inicializarTablero();
}