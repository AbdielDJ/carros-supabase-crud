# 🏎️ CarrosDB — Catálogo de Vehículos de Alto Rendimiento

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

> Catálogo interactivo de vehículos de alto rendimiento conectado en tiempo real a una base de datos en la nube con Supabase.

</div>

---

## 📸 Vista previa

> Diseño rojo deportivo con cards animadas, datos en tiempo real y experiencia de usuario premium.

---

## ✨ Características

- 🔴 Diseño **rojo deportivo** con fondo oscuro y efectos de brillo
- 🃏 Cards animadas con **hover effects** y transiciones suaves
- 📡 Conexión en **tiempo real** a Supabase
- 🖼️ Soporte para **imágenes** de cada vehículo
- 📊 Datos completos: marca, modelo, año, caballos de fuerza y precio
- 🔘 Botón **Ver detalle** por cada vehículo
- ⚡ Construido con **Vite** para máximo rendimiento
- 📱 Diseño **responsive** — funciona en móvil y desktop
- 🔒 Variables de entorno protegidas con `.env`

---

## 🛠️ Tecnologías usadas

| Tecnología | Uso |
|---|---|
| **Vite** | Bundler y servidor de desarrollo |
| **JavaScript Vanilla** | Lógica del frontend |
| **Supabase** | Base de datos en la nube (PostgreSQL) |
| **CSS3** | Animaciones y diseño deportivo |
| **Google Fonts** | Tipografía Rajdhani + Inter |

---

## 🚀 Instalación y uso

### 1. Clona el repositorio

```bash
git clone https://github.com/tu-usuario/carros-supabase.git
cd carros-supabase
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Configura las variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_KEY=tu_clave_publica_de_supabase
```

> ⚠️ **Nunca subas el archivo `.env` a GitHub.** Está incluido en el `.gitignore`.

### 4. Corre el proyecto

```bash
npm run dev
```

Abre tu navegador en `http://localhost:5173` 🚀

---

## 🗄️ Estructura de la base de datos

### Tabla: `vehiculos`

| Columna | Tipo | Descripción |
|---|---|---|
| `id` | SERIAL | Identificador único |
| `marca` | VARCHAR | Marca del vehículo |
| `modelo` | VARCHAR | Modelo del vehículo |
| `año` | INT | Año de fabricación |
| `caballos` | INT | Caballos de fuerza (HP) |
| `precio` | NUMERIC | Precio en DOP |
| `imagen` | TEXT | URL de la imagen del vehículo |

---

## 📁 Estructura del proyecto

```
carros-supabase/
├── public/
├── src/
│   ├── main.js          # Lógica principal y conexión a Supabase
│   └── style.css        # Estilos deportivos
├── .env                 # Variables de entorno (NO subir a GitHub)
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## ⚙️ Configuración de Supabase

1. Crea una cuenta en [supabase.com](https://supabase.com)
2. Crea un nuevo proyecto
3. Crea la tabla `vehiculos` con las columnas mencionadas
4. En **Authentication → Policies**, habilita lectura pública (`SELECT`) para la tabla
5. Copia tu **Project URL** y **Publishable Key** desde **Settings → API**
6. Pégalas en tu archivo `.env`

---

## 🎨 Decisiones de diseño

El proyecto va más allá de los requisitos básicos de una tabla HTML. Se optó por un diseño de **cards deportivas** con:

- Fondo negro con **glow rojo** en hover
- Fuente **Rajdhani** para los títulos (tipografía racing)
- Animación de entrada **staggered** (cada card aparece con un delay)
- **Stripe roja** decorativa bajo cada imagen
- Stats en grid con highlight en los caballos de fuerza
- Precio formateado en **DOP** con `toLocaleString`

---

## 📝 Licencia

Este proyecto fue desarrollado con fines educativos.

---

<div align="center">
  Hecho con ❤️ y mucho café ☕
</div>
