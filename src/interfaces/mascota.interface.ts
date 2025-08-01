import { Especie } from "../enums/especie.enum";
import { Usuario } from './usuario.interface';

export interface Mascota {
    id: number,
    nombre: string,
    especie: Especie,
    owner: Usuario
}