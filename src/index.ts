import { GestoDeUsuarios } from "./models/gestor-de-usuarios";
import { GestorDeMascotas } from "./models/gestor-de-mascotas";

import { crearUsuario } from "./utils/crear-usuario";
import { crearMascota } from "./utils/crear-mascota";

import { Rol } from "./enums/rol.enum";
import { State } from "./enums/state.enum";
import { Especie } from "./enums/especie.enum";


const gestor = new GestoDeUsuarios();
const gestoMascota = new GestorDeMascotas();


const user1 = crearUsuario(1, "Santino", "santy@mail.com", Rol.Admin);
const user2 = crearUsuario(2, "Alejandro", "ale@mail.com", Rol.Usuario);
const user3 = crearUsuario(3, "Florencia", "flopy@mail.com", Rol.Cliente);
const user4 = crearUsuario(4, "Hugo", "hugo@mail.com", Rol.Cliente);
const user5 = crearUsuario(5, "Griselda", "griselda@mail.com", Rol.Cliente);

const mascota1 = crearMascota(1, "Firulay", Especie.Perro, user3);
const mascota2 = crearMascota(2, "Michi", Especie.Gato, user4);
const mascota3 = crearMascota(3, "Firulay", Especie.Perro, user5);
const mascota4 = crearMascota(4, "Michufus", Especie.Gato, user3);

gestor.agregarUsuario(user1);
gestor.agregarUsuario(user2);
gestor.agregarUsuario(user3);
gestor.agregarUsuario(user4);
gestor.agregarUsuario(user5);

gestoMascota.agregarMascota(mascota1);
gestoMascota.agregarMascota(mascota2);
gestoMascota.agregarMascota(mascota3);
gestoMascota.agregarMascota(mascota4);

console.log("👥 Lista de Usuarios")
gestor.listarUsuarios();

// const usuarioEncontrado = gestor.buscarPorEmail("santy@mail.com");
// console.log("Usuario Encontrado: ", usuarioEncontrado);

// const usuarioEncontrado2 = gestor.buscarPorEmail("ale@mail.com");
// console.log("Usuario Encontrado: ", usuarioEncontrado2);



console.log("🐶 Lista de Mascotas");
gestoMascota.listarMascotas();
