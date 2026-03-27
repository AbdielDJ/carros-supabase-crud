# 🏎️ CarrosDB CRUD — Gestión de Vehículos de Alto Rendimiento

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

> Sistema de gestión completo (CRUD) para un catálogo de vehículos de alto rendimiento, conectado en tiempo real a una base de datos en la nube con Supabase.

**📚 Programación Web 1**

</div>

---

## 👤 Información del Estudiante

| Campo | Detalle |
|---|---|
| **Nombre** | Abdiel Misael de Jesus Francis |
| **Matrícula** | LR-2023-06049 |
| **Materia** | Programación Web 1 |

---

## 📸 Vista previa

> Diseño rojo deportivo con cards animadas, formulario integrado y operaciones CRUD en tiempo real sin recargar la página.

---

## ✨ Características

- 🔴 Diseño **rojo deportivo** con fondo oscuro y efectos de brillo
- 🃏 Cards animadas con **hover effects** y transiciones suaves
- ➕ **Insertar** vehículos desde un formulario integrado
- ✏️ **Editar** cualquier registro con carga automática en el formulario
- 🗑️ **Eliminar** registros con confirmación y animación de salida
- 📡 Todas las operaciones se reflejan **sin recargar la página**
- 🖼️ Soporte para imágenes con **placeholder elegante** si no hay URL
- 🔔 **Toast notifications** para confirmar cada acción
- 📱 Diseño **responsive** — funciona en móvil y desktop
- 🔒 Variables de entorno protegidas con `.env`

---

## 🛠️ Tecnologías usadas

| Tecnología | Uso |
|---|---|
| **Vite** | Bundler y servidor de desarrollo |
| **JavaScript Vanilla** | Lógica del frontend y manipulación del DOM |
| **Supabase** | Base de datos PostgreSQL en la nube + API REST |
| **CSS3** | Animaciones y diseño deportivo |
| **Google Fonts** | Tipografía Rajdhani + Inter |

---

## 🗄️ Operaciones CRUD implementadas

### ➕ CREATE — Insertar
Se capturan los datos del formulario HTML, se validan y se envían a Supabase usando el método `.insert()`. La nueva card aparece en pantalla sin recargar la página.

```javascript
const { error } = await supabase.from('vehiculos').insert([datos])
```

### 📖 READ — Leer
Al hacer clic en "Cargar Vehículos", se consultan todos los registros ordenados por `id` descendente y se renderizan dinámicamente como cards en el DOM.

```javascript
const { data } = await supabase.from('vehiculos').select('*').order('id', { ascending: false })
```

### ✏️ UPDATE — Actualizar
Al presionar el botón **Editar** de una card, los datos se cargan automáticamente en el formulario. Al guardar, se actualiza el registro en Supabase usando `.update().eq('id', id)`.

```javascript
const { error } = await supabase.from('vehiculos').update(datos).eq('id', editingId)
```

### 🗑️ DELETE — Eliminar
Al presionar **Eliminar**, se muestra una confirmación. Si se acepta, se elimina de Supabase y la card desaparece con una animación suave sin recargar la página.

```javascript
const { error } = await supabase.from('vehiculos').delete().eq('id', id)
```

---

## 🗃️ Estructura de la base de datos

### Tabla: `vehiculos`

| Columna | Tipo | Descripción |
|---|---|---|
| `id` | SERIAL | Identificador único |
| `marca` | VARCHAR | Marca del vehículo |
| `modelo` | VARCHAR | Modelo del vehículo |
| `año` | INT | Año de fabricación |
| `caballos` | INT | Caballos de fuerza (HP) |
| `precio` | NUMERIC | Precio en DOP |
| `imagen` | TEXT | URL de la imagen (opcional) |

### Políticas de acceso (RLS)

| Operación | Política |
|---|---|
| SELECT | Lectura pública |
| INSERT | Permitido (anon) |
| UPDATE | Permitido (public) |
| DELETE | Permitido (anon) |

---

## 📁 Estructura del proyecto

```
carros-supabase-crud/
├── public/
├── src/
│   ├── main.js          # Lógica CRUD y conexión a Supabase
│   └── style.css        # Estilos deportivos
├── .env                 # Variables de entorno (NO subir a GitHub)
├── .gitignore
├── index.html           # Estructura HTML con formulario
├── package.json
└── vite.config.js
```

---

## 🚀 Instalación y uso

### 1. Clona el repositorio

```bash
git clone https://github.com/tu-usuario/carros-supabase-crud.git
cd carros-supabase-crud
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Configura las variables de entorno

Crea un archivo `.env` en la raíz:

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

## ⚙️ Configuración de Supabase

1. Crea una cuenta en [supabase.com](https://supabase.com)
2. Crea un nuevo proyecto
3. Crea la tabla `vehiculos` con las columnas mencionadas
4. En **Authentication → Policies**, habilita las 4 políticas: SELECT, INSERT, UPDATE y DELETE
5. Copia tu **Project URL** y **Publishable Key** desde **Settings → API**
6. Pégalas en tu archivo `.env`

---

## 🎨 Decisiones de diseño

El proyecto utiliza un diseño de **cards deportivas** en lugar de una tabla HTML tradicional:

- Fondo negro con **glow rojo** en hover
- Fuente **Rajdhani** para títulos (tipografía racing)
- Animación de entrada **staggered** por card
- **Toast notifications** en lugar de alerts del navegador
- Animación de salida al eliminar una card
- Scroll automático al formulario al presionar Editar
- Precio formateado en **DOP** con `toLocaleString`

---

## 📝 Nota académica

Este proyecto fue desarrollado como actividad de la materia **Programación Web 1**. Extiende el proyecto anterior agregando las operaciones de escritura (INSERT, UPDATE, DELETE) manteniendo el diseño y la conexión a Supabase ya configurada.

---

<div align="center">
  Hecho con ❤️ y mucho café ☕ — Abdiel Francis · LR-2023-06049
</div>
