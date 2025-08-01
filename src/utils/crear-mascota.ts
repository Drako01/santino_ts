import { Mascota } from "../interfaces/mascota.interface";
import { Especie } from "../enums/especie.enum";
import { Usuario } from '../interfaces/usuario.interface';

export function crearMascota(
    id: number,
    nombre: string,
    especie: Especie,
    owner: Usuario
): Mascota{
    return {
        id,
        nombre,
        especie,
        owner
    }
}