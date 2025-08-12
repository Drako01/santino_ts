
# 📘 Guía Completa de TypeScript para Iniciarse

## 📌 Introducción

TypeScript es un **superset** de JavaScript, lo que significa que añade características adicionales al lenguaje JavaScript, como **tipado estático** y **clases**, pero sigue siendo JavaScript por debajo. El código TypeScript se compila a JavaScript para que pueda ejecutarse en navegadores o Node.js.

---

## 🚀 Instalación de TypeScript

### 1️⃣ Requisitos previos

- Tener **Node.js** instalado.
- Tener **npm** (incluido con Node.js).

Verifica:

```bash
node -v
npm -v
```

### 2️⃣ Instalación global

```bash
npm install -g typescript
```

### 3️⃣ Verificar instalación

```bash
tsc -v
```

---

## 📂 Crear un proyecto TypeScript

1. Crear carpeta del proyecto:

```bash
mkdir mi-proyecto-ts
cd mi-proyecto-ts
```

2. Inicializar proyecto:

```bash
npm init -y
```

3. Instalar TypeScript localmente:

```bash
npm install typescript --save-dev
```

4. Crear configuración `tsconfig.json`:

```bash
npx tsc --init
```

Archivo `tsconfig.json` básico:

```json
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "outDir": "./dist",
    "strict": true
  },
  "include": ["src"]
}
```

---

## ✏️ Primer archivo TypeScript

1. Crear carpeta `src` y un archivo `index.ts`:

```ts
let mensaje: string = "Hola TypeScript";
console.log(mensaje);
```

2. Compilar a JavaScript:

```bash
npx tsc
```

3. Ejecutar:

```bash
node dist/index.js
```

---

## 🎯 Conceptos básicos

### 1. Tipos básicos

```ts
let texto: string = "Hola";
let numero: number = 42;
let verdadero: boolean = true;
let indefinido: undefined = undefined;
let nulo: null = null;
let cualquiera: any = "puede ser cualquier cosa";
```

### 2. Arreglos y Tuplas

```ts
let numeros: number[] = [1, 2, 3];
let mezcla: [string, number] = ["Edad", 30];
```

### 3. Objetos

```ts
let persona: { nombre: string; edad: number } = {
  nombre: "Juan",
  edad: 25
};
```

### 4. Funciones

```ts
function saludar(nombre: string): string {
  return `Hola, ${nombre}`;
}

console.log(saludar("María"));
```

### 5. Interfaces

```ts
interface Usuario {
  id: number;
  nombre: string;
  activo: boolean;
}

let user: Usuario = { id: 1, nombre: "Pedro", activo: true };
```

### 6. Clases

```ts
class Persona {
  constructor(public nombre: string, public edad: number) {}

  saludar(): void {
    console.log(`Hola, me llamo ${this.nombre} y tengo ${this.edad} años`);
  }
}

const persona1 = new Persona("Ana", 28);
persona1.saludar();
```

### 7. Herencia

```ts
class Estudiante extends Persona {
  curso: string;

  constructor(nombre: string, edad: number, curso: string) {
    super(nombre, edad);
    this.curso = curso;
  }

  saludar(): void {
    super.saludar();
    console.log(`Estudio el curso de ${this.curso}`);
  }
}

const estudiante1 = new Estudiante("Carlos", 22, "TypeScript");
estudiante1.saludar();
```

### 8. Tipos personalizados (`type`)

```ts
type ID = number | string;
let identificador: ID = 123;
identificador = "ABC123";
```

### 9. Genéricos

```ts
function identidad<T>(valor: T): T {
  return valor;
}

console.log(identidad<string>("Hola"));
console.log(identidad<number>(100));
```

### 10. Enumeraciones (`enum`)

```ts
enum Color {
  Rojo,
  Verde,
  Azul
}

let c: Color = Color.Verde;
console.log(c); // 1
```

---

## ⚙️ Compilación Automática

Para que TypeScript compile automáticamente cuando guardes cambios:

```bash
npx tsc --watch
```

---

## 📦 Ejecutar sin compilar (ts-node)

Instalar `ts-node`:

```bash
npm install -D ts-node
```

Ejecutar:

```bash
npx ts-node src/index.ts
```

---

## 🔹 Consejos para aprender más rápido

- Empieza tipando todo lo que puedas.
- Usa `strict` en el `tsconfig.json` para buenas prácticas.
- Aprende las diferencias con JavaScript.
- Practica con ejemplos reales.

---

## 📚 Recursos recomendados

- [Documentación oficial TypeScript](https://www.typescriptlang.org/)
- [Playground de TypeScript](https://www.typescriptlang.org/play)

---

## 🧑‍🏫 Profesor  

👨‍💻 **Alejandro Daniel Di Stefano**  
📌 **Desarrollador Full Stack**  
🔗 **GitHub:** [Drako01](https://github.com/Drako01)  
