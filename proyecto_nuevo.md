# 📝 📘 Enunciado

## 💼 Trabajo Práctico - Gestión de Biblioteca (TypeScript)

### 🎯 Objetivo

> Crear un sistema básico para gestionar libros y usuarios de una biblioteca usando TypeScript. El sistema debe permitir agregar libros, registrar usuarios y asignar libros prestados a usuarios.

### 📋 Requisitos

#### ***🧑 Usuarios***

    * Cada usuario debe tener:
        - id (número)
        - nombre (string)
        - email (string)
        - rol (enum): puede ser ADMIN o LECTOR
        - telefono (string)

#### ***📚 Libros***

    * Cada libro debe tener:
        - id (número)
        - titulo (string)
        - autor (string)
        - disponible (boolean)
        - prestadoA (usuario o null)

### **🛠 Funcionalidades requeridas**

1. Crear usuarios con tipo LECTOR o ADMIN.

2. Agregar libros al sistema.

3. Listar todos los libros y su estado (disponible o prestado).

4. Prestar un libro a un usuario (si está disponible).

5. Devolver un libro.

6. Buscar libros por título o autor.

### **🧠 Reglas de negocio**

* Solo usuarios LECTOR pueden recibir libros prestados.

* No se puede prestar un libro que ya está prestado.

* No se puede devolver un libro que no fue prestado.

## **⚙️ Estructura sugerida (carpetas)**

```bash
ts-biblioteca/
├── src/
│   ├── enums/
│   │   └── rol.enum.ts
│   ├── interfaces/
│   │   ├── usuario.interface.ts
│   │   └── libro.interface.ts
│   ├── models/
│   │   ├── gestor-usuarios.ts
│   │   └── gestor-libros.ts
│   ├── utils/
│   │   ├── crear-usuario.ts
│   │   └── crear-libro.ts
│   └── index.ts
├── tsconfig.json

```
