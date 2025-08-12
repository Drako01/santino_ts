// Spread Operator

// Clonar un Array

const original = [1, 2, 3];
const copia = [...original];
const copiaAmpliada = [...original, 4, 5, 6];

console.log("original ", original);
// console.log("copia ", copia);
// console.log("copiaAmpliada ", copiaAmpliada);

const original2 = [7, 8, 9];

const arrayCompleto = [...copiaAmpliada, ...original2];
// console.log("arrayCompleto ", arrayCompleto);

// console.log(...copiaAmpliada);

// Iterando Strings
const palabra = "Hola Mundo";
const letras = [...palabra];

// console.log(letras);

// En Objetos

const persona = {
    nombre: "Alejandro",
    edad: 49,
    email: "alejandro@mail.com"
}

const clon = { ...persona };

console.log("persona ", persona);
console.log("clon ", clon);

const personaAmpliada = {
    ...persona,
    telefono: 1122226666,
    direccion: "Mi casa 123",
    pais: "Argentina"
}

console.log("personaAmpliada ", personaAmpliada);

const datosDeUbicacion = {
    direccion: "Mi casa 123",
    pais: "Argentina"
}

const personaMejorada = {
    ...persona,
    telefono: 1122226666,
    ubicacion: {
        ...datosDeUbicacion
    }
}

console.log("personaMejorada ", personaMejorada);

console.log("direccion ", personaMejorada.ubicacion.direccion);

const personaMejoradaCorregida = {
    ...persona,
    telefono: 226665555,
    ubicacion: {
        ...datosDeUbicacion
    }
}

console.log("personaMejoradaCorregida ", personaMejoradaCorregida);

const persona3 = {
    ...personaMejoradaCorregida,
    nombre: "Santino Buttazzoni",
    email: "santy@mail.com"
}

console.log("persona3 ", persona3);

// Spread en Funciones

function sumar(a, b, c) {
    return a + b + c;
}

const numeros = [1, 2, 3];

console.log("Resultado: ", sumar(...numeros));

function sumarConSpread(...parametros) {
    return parametros.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumarConSpread(3, 4, 5, 6));
const numeros2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(sumarConSpread(...numeros2));
