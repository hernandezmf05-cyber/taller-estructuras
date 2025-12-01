import Task from './models/Task.js';

const tareaUno = new Task('Estudiar JavaScript');
console.log('Antes de completar:', tareaUno);

tareaUno.marcarCompletada();
console.log('Después de completar:', tareaUno);