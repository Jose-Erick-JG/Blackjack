

/*
    2C = Two of Clubs (Treboles)
    2D = Two of Diamonds (Diamantes)
    2H = Two of Hearts (Corazones)
    2S = Two of Spades (Espadas)
*/

let deck = [];
const tipos = ['C', 'D', 'H', 'S'];
const especxiales = ['A', 'J', 'Q', 'K']; //Cualquiera vale 10
let puntosJugador = 0;
let puntosComputadora = 0;

//Referencias
const btnPedir = document.querySelector('#btnPedir');
const puntosHTML = document.querySelectorAll('small'); //Selecciona todos los small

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

//this function allows you to take a card
const perdirCarta = () => {
    if (deck.length === 0) {
        throw 'No hay cartas en el deck';
    }
    const carta = deck.pop();
    console.log(carta);
    console.log(deck);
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
const valor = valorCarta(perdirCarta());
console.log({ valor })

//Eventos
btnPedir.addEventListener('click', () => {
    const carta = perdirCarta();
    puntosJugador += valorCarta(carta);
    puntosHTML[0].innerText = puntosJugador;
});