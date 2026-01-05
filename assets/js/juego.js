

/*
    2C = Two of Clubs (Treboles)
    2D = Two of Diamonds (Diamantes)
    2H = Two of Hearts (Corazones)
    2S = Two of Spades (Espadas)
*/

let deck = [];
const tipos = ['C', 'D', 'H', 'S'];
const especiales = ['A', 'J', 'Q', 'K']; //Cualquiera vale 10
let puntosJugador = 0;
let puntosComputadora = 0;

//Referencias
const btnPedir = document.querySelector('#btnPedir');
const btnDetener = document.querySelector('#btnDetener');
const btnNuevo = document.querySelector('#btnNuevo');

const puntosHTML = document.querySelectorAll('small'); //Selecciona todos los small
const divCartasJugador = document.querySelector('#jugador-cartas');
const divCartasJugadorComputadora = document.querySelector('#computadora-cartas');

//This function creates a new deck
const crearDeck = () => {
    for (let i = 2; i <= 10; i++) {
        for (let j = 0; j < tipos.length; j++) {
            deck.push(i + tipos[j]);
        }
    }
    deck = _.shuffle(deck);
    return deck;
}

crearDeck();
console.log(deck);
//this function allows you to take a card
const perdirCarta = () => {
    if (deck.length === 0) {
        throw 'No hay cartas en el deck';
    }
    const carta = deck.pop();
    // console.log(carta);

    return carta;
}

const valorCarta = (carta) => {
    const valor = carta.substring(0, carta.length - 1);
    return (isNaN(valor)) ?
        (valor === 'A') ? 11 : 10
        : valor * 1;
    // let puntos = 0;

    // if (isNaN(valor)) {
    //     puntos = (valor === 'A') ? 11 : 10;
    // } else {
    //     puntos = valor * 1;
    // }
    // console.log(puntos)
}

//turno de la compuntadora
const turnoComputadora = (puntosMinimos) => {
    do {
        const carta = perdirCarta();
        puntosComputadora += valorCarta(carta);
        puntosHTML[1].innerText = puntosComputadora;

        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        divCartasJugadorComputadora.append(imgCarta);

        if (puntosMinimos > 21) {
            break;
        }
    } while ((puntosComputadora < puntosMinimos) && (puntosMinimos <= 21));

    setTimeout(() => {
        if ((puntosComputadora === puntosMinimos)) {
            alert('Empate');
        } else if (puntosMinimos > 21) {
            alert('Computadora gana');
        } else if (puntosComputadora > 21) {
            alert('Jugador gana');
        } else if (puntosMinimos < puntosComputadora) {
            alert('Jugador gana');
        }
    }, 100);
}

//Eventos
btnPedir.addEventListener('click', () => {
    const carta = perdirCarta();
    puntosJugador += valorCarta(carta);
    puntosHTML[0].innerText = puntosJugador;

    const imgCarta = document.createElement('img');
    imgCarta.src = `assets/cartas/${carta}.png`;
    imgCarta.classList.add('carta');
    divCartasJugador.append(imgCarta);

    if (puntosJugador > 21) {
        console.warn('Lo siento mucho, perdiste');
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputadora(puntosJugador);
    } else if (puntosJugador === 21) {
        conosole.warn('21, genial!');
        btnPedir.disabled = true;
        btnDetener.disabled = true;

        turnoComputadora(puntosJugador);
    }
});

btnDetener.addEventListener('click', () => {
    btnPedir.disabled = true;
    btnDetener.disabled = true;
    turnoComputadora(puntosJugador);
})

btnNuevo.addEventListener('click', () => {
    deck = [];
    deck = crearDeck();
    puntosJugador = 0;
    puntosComputadora = 0;
    puntosHTML[0].innerText = 0;
    puntosHTML[1].innerText = 0;
    divCartasJugador.innerHTML = '';
    divCartasJugadorComputadora.innerHTML = '';
    btnDetener.disabled = false;
    btnPedir.disabled = false;
})