import { User } from './models/User.js';
import { ROLES } from './config/roles.js';

const admin = new User('Carlos', ROLES.ADMIN);
const invitado = new User('Ana');

console.log('Administrador:', admin);
console.log('Invitado:', invitado);