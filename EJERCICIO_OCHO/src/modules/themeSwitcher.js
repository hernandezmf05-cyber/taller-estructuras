import { CONFIG } from '../config/settings.js';

function cambiarTema() {
  if (CONFIG.tema === 'claro') {
    CONFIG.tema = 'oscuro';
  } else {
    CONFIG.tema = 'claro';
  }
}

export { cambiarTema };