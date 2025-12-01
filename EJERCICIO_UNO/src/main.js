import { productoUno, productoDos, productoTres } from "./modules/products.js";
import { calcularTotal } from "./modules/calculator.js";


let totalUno = calcularTotal(productoUno.precio);
console.log(`El producto ${productoUno.nombre} cuesta $${totalUno} con impuesto`);

let totalDos = calcularTotal(productoDos.precio);
console.log(`El producto ${productoDos.nombre} cuesta $${totalDos} con impuesto`);

let totalTres = calcularTotal(productoTres.precio);
console.log(`El producto ${productoTres.nombre} cuesta $${totalTres} con impuesto`);