import { color1, color2, color3, color4 } from '../data/color.js';

function buscarHex(nombreColor) {
  if (nombreColor === color1.nombre) {
    return color1.hex;
  }
  if (nombreColor === color2.nombre) {
    return color2.hex;
  }
  if (nombreColor === color3.nombre) {
    return color3.hex;
  }
  if (nombreColor === color4.nombre) {
    return color4.hex;
  }

  return null;
}

export { buscarHex };