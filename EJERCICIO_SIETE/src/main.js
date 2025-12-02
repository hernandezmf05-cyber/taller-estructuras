import { Player } from './models/Players.js';

const jugador1 = new Player('Jordan', 10, 3);
const jugador2 = new Player('Liam', 8, 4);

console.log(jugador1);
console.log(jugador2);

if (jugador1.puntajeFinal > jugador2.puntajeFinal) {
  console.log(`${jugador1.nombre} ganó`);
} else if (jugador2.puntajeFinal > jugador1.puntajeFinal) {
  console.log(`${jugador2.nombre} ganó`);
} else {
  console.log('Empate');
}