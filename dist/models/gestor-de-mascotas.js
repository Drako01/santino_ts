"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GestorDeMascotas = void 0;
class GestorDeMascotas {
    mascotas = [];
    agregarMascota(mascota) {
        this.mascotas.push(mascota);
    }
    listarMascotas() {
        this.mascotas.forEach(m => {
            console.log(`Nombre: ${m.nombre} | Especie: ${m.especie} - Dueño: ${m.owner.nombre}`);
        });
    }
    buscarPorNombre(nombre) {
        return this.mascotas.filter(m => m.nombre.toLowerCase() === nombre.toLowerCase());
    }
}
exports.GestorDeMascotas = GestorDeMascotas;
