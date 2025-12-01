import { areaCirculo, areaCuadrado, areaTriangulo } from './utils/geometry.js';

const areaCircu = areaCirculo(10);
const areaCuadra = areaCuadrado(5);
const areaTrian = areaTriangulo(10, 20);

console.log('Área del círculo:', areaCircu);
console.log('Área del cuadrado:', areaCuadra);
console.log('Área del triángulo:', areaTrian);