# Frontend Mobile — React Native (Expo)

Este proyecto corresponde al **frontend mobile** de la prueba técnica. Consume la API REST desarrollada en **Symfony 6** para listar libros y su rating promedio.

---

## 🧰 Tecnologías utilizadas

* **React Native** con **Expo**
* **Axios** para consumo de API
* **React Hooks** (`useState`, `useEffect`)

---

## 📦 Requisitos previos

* Node.js >= 18
* npm o yarn
* Backend Symfony ejecutándose en la misma red local
* Expo Go (si se prueba en celular real)

Por defecto, el backend debe estar disponible en la IP de tu máquina:

```
http://192.168.X.X:8000
```

> Reemplaza `192.168.X.X` por tu IP local real.

---

## ⚙️ Instalación

1. Entrar a la carpeta del frontend mobile:

```bash
cd mobile_books_reviews
```

2. Instalar dependencias:

```bash
npm install
```

---

## 🔧 Configuración de entorno

Crear el archivo **`.env`** en la raíz del proyecto:

```env
EXPO_PUBLIC_API_URL=http://192.168.X.X:8000/api
```

> Esta variable se usa para consumir el backend desde el servicio de libros.

---

## ▶️ Ejecutar el proyecto

```bash
npm start
```

Opciones de prueba:

* **Celular real:** escanea el QR con Expo Go (mismo WiFi que la PC)
* **Emulador Android:** presiona `a` en la consola de Expo
* **Web preview:** presiona `w` en la consola de Expo

---

## 📡 Funcionalidad implementada

### GET /api/books

* Consume el endpoint del backend
* Muestra:

  * Título
  * Autor
  * Año de publicación
  * Rating promedio
* Botón para **refrescar** la lista
* Manejo básico de errores (mensaje visible si falla la carga)

---

## 📹 Video de demostración

El funcionamiento del frontend mobile se muestra en el video incluido en el README principal del repositorio (Google Drive / YouTube).
https://drive.google.com/file/d/1faDJvDvG__OiYH398h54c-eLDyC0tfhu/view?usp=sharing
---

✅ **Este frontend cumple con los requerimientos mínimos solicitados para React Native en la prueba técnica.**
