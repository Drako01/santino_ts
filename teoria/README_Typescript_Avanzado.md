
# 📘 Guía Avanzada de TypeScript (Parte 2)

En esta segunda parte veremos características más avanzadas de TypeScript que te ayudarán a escribir código más robusto y escalable.

---

## 🧠 Tipos Avanzados

### 1. **Union Types** y **Intersection Types**

```ts
type Admin = {
  nombre: string;
  privilegios: string[];
};

type Empleado = {
  nombre: string;
  fechaInicio: Date;
};

// Union
type Usuario = Admin | Empleado;

// Intersection
type UsuarioCompleto = Admin & Empleado;

const user1: Usuario = { nombre: "Ana", privilegios: ["crear-servidor"] };
const user2: UsuarioCompleto = {
  nombre: "Pedro",
  privilegios: ["admin"],
  fechaInicio: new Date()
};
```

### 2. **Type Guards** (Protección de Tipos)

```ts
function imprimirInformacion(usuario: Usuario) {
  console.log(`Nombre: ${usuario.nombre}`);
  
  if ("privilegios" in usuario) {
    console.log(`Privilegios: ${usuario.privilegios}`);
  }
  if ("fechaInicio" in usuario) {
    console.log(`Fecha de inicio: ${usuario.fechaInicio}`);
  }
}
```

---

## 🔍 Narrowing (Refinamiento de Tipos)

TypeScript puede **reducir** el tipo de una variable según condiciones.

```ts
function imprimirID(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id);
  }
}
```

---

## 🏗 Namespaces y Módulos

### Namespace

```ts
namespace Utilidades {
  export function saludar(nombre: string) {
    return `Hola, ${nombre}`;
  }
}

console.log(Utilidades.saludar("María"));
```

### Módulos (import/export)

```ts
// archivo persona.ts
export class Persona {
  constructor(public nombre: string) {}
}

// archivo index.ts
import { Persona } from "./persona";
const p = new Persona("Juan");
console.log(p.nombre);
```

---

## ⚙ Decoradores

> Los decoradores permiten añadir comportamiento a clases, métodos o propiedades.

1. Activar en `tsconfig.json`:

```json
"experimentalDecorators": true
```

2. Ejemplo:

```ts
function log(clase: Function) {
  console.log(`Clase creada: ${clase.name}`);
}

@log
class Producto {
  constructor(public nombre: string) {}
}
```

---

## 📑 Tipos Condicionales

```ts
type EsNumero<T> = T extends number ? "Es número" : "No es número";

type Test1 = EsNumero<number>; // "Es número"
type Test2 = EsNumero<string>; // "No es número"
```

---

## 🧩 Utility Types (Tipos utilitarios)

TypeScript trae tipos predefinidos muy útiles:

```ts
interface UsuarioBase {
  id: number;
  nombre: string;
  email?: string;
}

type SoloLectura = Readonly<UsuarioBase>;
type Parcial = Partial<UsuarioBase>;
type Obligatorio = Required<UsuarioBase>;
type SoloID = Pick<UsuarioBase, "id">;
type SinEmail = Omit<UsuarioBase, "email">;
```

---

## 🌀 Generics Avanzados

```ts
interface RespuestaAPI<T> {
  data: T;
  status: number;
}

function obtenerDatos<T>(url: string): Promise<RespuestaAPI<T>> {
  return fetch(url).then(res => res.json());
}

// Uso
obtenerDatos<{ nombre: string }>("/api/user")
  .then(res => console.log(res.data.nombre));
```

---

## 🎯 Inferencia y `as const`

```ts
let colores = ["rojo", "verde", "azul"] as const;

type Colores = typeof colores[number]; // "rojo" | "verde" | "azul"
```

---

## 🛠 Mapped Types

```ts
type Opciones = "darkMode" | "notifications";

type Configuracion = {
  [K in Opciones]: boolean;
};

const config: Configuracion = {
  darkMode: true,
  notifications: false
};
```

---

## ⚠ Manejo de errores con `never`

```ts
function lanzarError(mensaje: string): never {
  throw new Error(mensaje);
}
```

---

## 📚 Recomendaciones para seguir aprendiendo

- Practicar con proyectos reales.
- Usar TypeScript en frameworks como **Angular**, **React** o **NestJS**.
- Profundizar en **Decoradores**, **Generics complejos** y **patrones de diseño** en TypeScript.

---

## 🧑‍🏫 Profesor  

👨‍💻 **Alejandro Daniel Di Stefano**  
📌 **Desarrollador Full Stack**  
🔗 **GitHub:** [Drako01](https://github.com/Drako01)  
