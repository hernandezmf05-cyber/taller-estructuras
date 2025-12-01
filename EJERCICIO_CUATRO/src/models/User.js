import { ROLES } from '../config/roles.js';

export class User {
  constructor(nombre, rol = ROLES.GUEST) {
    this.nombre = nombre;
    this.rol = rol;
  }
}