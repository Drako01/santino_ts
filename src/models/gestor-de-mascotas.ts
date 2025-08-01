import { Mascota } from "../interfaces/mascota.interface";

export class GestorDeMascotas {
    private mascotas: Mascota[] = [];

    agregarMascota(mascota: Mascota): void{
        this.mascotas.push(mascota);
    }

    listarMascotas(): void{
        this.mascotas.forEach( m => {
            console.log(`Nombre: ${m.nombre} | Especie: ${m.especie} - Dueño: ${m.owner.nombre}`);
        })
    }

    buscarPorNombre(nombre: string): Mascota[]{
        return this.mascotas.filter(m => m.nombre.toLowerCase() === nombre.toLowerCase());
    }

}