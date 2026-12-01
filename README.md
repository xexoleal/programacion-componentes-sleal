# Examen Final - Programación de Componentes

Aplicación desarrollada en **React** y **Bootstrap**, conectada a **Firebase** y empaquetada para Android con **Apache Cordova**. El proyecto integra los tres ejercicios solicitados dentro de una sola interfaz organizada por pestañas.

## Autor
- Sergio Leal

## Descripción de los Ejercicios

### Ejercicio 1: Carrito de Compras
- Muestra un listado de productos mediante los componentes `ListaProductos` y `ProductoItem`.
- Permite ir agregando productos al carrito y calcula el monto total de forma dinámica en pantalla.

### Ejercicio 2: Formulario con Cloud Firestore
- Permite ingresar nombre, correo electrónico y un mensaje.
- Guarda cada envío directamente en la base de datos de **Firebase Cloud Firestore** y lo refleja en tiempo real.

### Ejercicio 3: Autenticación y Carga de Archivos
- Implementa el registro e inicio de sesión de usuarios con **Firebase Authentication**, validando si el correo ingresado ya existe.
- Una vez autenticado el usuario, habilita la carga de archivos convirtiendo el archivo a Base64 mediante `FileReader`, mostrando el progreso y almacenando el registro en **Firebase Cloud Firestore** (colección `archivos_subidos`) con vista previa y descarga.

## Herramientas y Tecnologías
- React (Create React App)
- Bootstrap
- Firebase (Authentication, Cloud Firestore y Storage)
- Apache Cordova

## Cómo ejecutarlo en local
```bash
npm install
npm start
```

## Enlaces del Proyecto
- **Página en Netlify:** [https://programacion-componentes-sleal.netlify.app](https://programacion-componentes-sleal.netlify.app)
- **Repositorio en GitHub:** [https://github.com/xexoleal/programacion-componentes-sleal](https://github.com/xexoleal/programacion-componentes-sleal)