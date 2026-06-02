# Pinterest Clone - Vite + Unsplash API

Una réplica de Pinterest construida con Vite, componentes reutilizables y la API de Unsplash.

## 🚀 Características

- ✅ Búsqueda de imágenes en tiempo real
- ✅ Galería responsiva tipo masonry
- ✅ Scroll infinito para cargar más imágenes
- ✅ Información del fotógrafo (nombre, foto de perfil, likes)
- ✅ Volver al estado inicial clickeando el logo
- ✅ Limpieza automática del input después de buscar
- ✅ Componentes reutilizables bien estructurados
- ✅ Diseño full responsive (desktop, tablet, mobile)

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn
- Cuenta en Unsplash (para obtener la API key)

## 🔧 Instalación

### 1. Clonar o descargar el proyecto

```bash
git clone tu-repositorio
cd Pinterest
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la API key de Unsplash

1. Ve a https://unsplash.com/developers
2. Crea una cuenta si no la tienes
3. Registra una aplicación
4. Copia tu Access Key
5. Abre el archivo `.env.local` en la raíz del proyecto
6. Reemplaza `your_unsplash_access_key_here` con tu API key:

```env
VITE_UNSPLASH_KEY=your_actual_api_key_here
```

## 🏃 Ejecutar el Proyecto

### Modo Desarrollo

```bash
npm run dev
```

Luego abre `http://localhost:5173` en tu navegador.

### Build para Producción

```bash
npm run build
```

### Vista Previa de Producción

```bash
npm run preview
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── Header.js        # Componente del encabezado con logo
│   ├── SearchBar.js     # Componente de búsqueda
│   ├── Gallery.js       # Componente de galería
│   └── PhotoCard.js     # Componente individual de foto
├── services/
│   └── unsplash.js      # Servicio de API de Unsplash
├── main.js              # Aplicación principal
└── style.css            # Estilos CSS responsivos
```

## 💻 Funcionalidades Principales

### Búsqueda
- Escribe en la barra de búsqueda y presiona Enter
- El input se limpiará automáticamente después de buscar

### Volver al Inicio
- Haz clic en el logo "📌 Pinterest" para volver al estado inicial
- Se mostrarán imágenes aleatorias nuevamente

### Scroll Infinito
- Cuando llegas al final de la página, se cargan automáticamente más imágenes
- Funciona tanto en búsquedas como en el estado inicial

### Información de Fotos
- Al pasar el ratón sobre una foto, verás:
  - Nombre del fotógrafo
  - Foto de perfil del fotógrafo
  - Número de likes

## 📱 Responsividad

El proyecto es 100% responsivo:
- **Desktop**: 4 columnas en galería
- **Tablet**: 3 columnas (hasta 768px)
- **Mobile**: 2 columnas (hasta 480px)

## 🎨 Colores y Diseño

Inspirado en Pinterest:
- Color primario: `#e60023` (Rojo Pinterest)
- Fondo secundario: `#f5f5f5` (Gris claro)
- Sombras suaves para profundidad
- Transiciones suaves en interacciones

## 🔍 Endpoint de API Utilizado

```
GET https://api.unsplash.com/search/photos?query={query}&page={page}&per_page={per_page}&client_id={accessKey}
```

Alternativa para imágenes aleatorias:
```
GET https://api.unsplash.com/photos/random?count={count}&client_id={accessKey}
```

## 📚 Datos Obtenidos de la API

De cada foto se obtienen:
- ID de la foto
- URLs de diferentes tamaños (small, full)
- Información del usuario (nombre, username, foto de perfil)
- Número de likes
- Descripción alt

## 🚀 Próximas Mejoras Posibles

- [ ] Modal para ver foto en grande
- [ ] Guardar fotos favoritas en localStorage
- [ ] Compartir fotos
- [ ] Filtros avanzados
- [ ] Categorías temáticas

## 📄 Licencia

Este proyecto es un clone educativo de Pinterest y utiliza la API pública de Unsplash.

## 🙋 Soporte

Para problemas con la API de Unsplash, consulta:
https://unsplash.com/documentation
