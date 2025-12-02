import { buscarHex } from './utils/search.js';

const colorBuscado = 'amarillo';
const resultado = buscarHex(colorBuscado);

if (resultado) {
  console.log(`El color ${colorBuscado} tiene el código ${resultado}`);
} else {
  console.log('Color no encontrado');
}