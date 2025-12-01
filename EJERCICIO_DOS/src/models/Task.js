import { generarID } from "../utils/ids.js";

export default class Task {
    constructor(titulo){
    this.id = generarID();
    this.titulo = titulo;
    this.completada = false;
    }
    marcarCompletada() {
    this.completada = true;
  }
}