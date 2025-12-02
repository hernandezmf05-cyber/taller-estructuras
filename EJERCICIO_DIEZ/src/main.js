import { Message } from './components/Message.js';

const mensajeLargo = new Message(
  'Este es un mensaje demasiado largo que claramente supera los cincuenta caracteres permitidos'
);

const mensajeCorto = new Message('Hola mundo');

console.log(mensajeLargo);
console.log(mensajeCorto);