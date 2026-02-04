# BDD - Futurama Characters App

## Examen Final - Aplicación Ionic Futurama

Esta aplicación móvil desarrollada con Ionic + React muestra una lista de personajes de Futurama consumiendo datos de la API REST de Futurama.

## 🚀 Características Implementadas

- ✅ Consumo de API de Futurama con Axios
- ✅ Lista de personajes ordenada por ID
- ✅ Visualización de imagen, nombre, género y estado vital
- ✅ Manejo de estado de carga (IonLoading)
- ✅ Manejo de estado de error
- ✅ Manejo de estado vacío
- ✅ Interfaz con componentes Ionic (IonList, IonItem, IonAvatar, IonCard)
- ✅ TypeScript con interfaces tipadas

## 🛠️ Tecnologías Utilizadas

- **Framework:** Ionic 8.5.0
- **Librería UI:** React 18.3.1
- **Lenguaje:** TypeScript 5.6.3
- **HTTP Client:** Axios
- **Build Tool:** Vite 6.0.11

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# El proyecto ya incluye Axios instalado
```

## 🚀 Ejecutar la Aplicación

```bash
# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📱 Estructura del Proyecto

```
src/
├── App.tsx                 # Componente principal con routing
├── main.tsx               # Punto de entrada
├── pages/
│   ├── Home.tsx           # Página principal con lista de personajes
│   └── Home.css           # Estilos de la página
└── types/
    └── Character.ts       # Interfaces TypeScript para los datos
```

## 🎯 API Utilizada

**Endpoint:** `https://futuramaapi.com/api/characters`

**Parámetros:**
- `orderBy=id` - Ordenar por ID
- `orderByDirection=asc` - Orden ascendente
- `page=1` - Página 1
- `size=50` - 50 resultados por página

## 📸 Capturas de Pantalla

La aplicación muestra:
- Encabezado con título "Futurama Characters"
- Lista de personajes con avatares
- Nombre del personaje
- Género (MALE, FEMALE, OTHER)
- Estado vital (ALIVE, DEAD, UNKNOWN)

## 👨‍💻 Implementación

### Consumo de API

El componente `Home.tsx` utiliza:
- `useEffect` para cargar datos al montar el componente
- `axios.get()` con los parámetros requeridos
- Estados para `characters`, `loading` y `error`

### Visualización

Cada personaje se muestra en un `IonItem` con:
- `IonAvatar` para la imagen
- `IonLabel` con nombre, género y estado
- CSS personalizado para el diseño

### Manejo de Estados

- **Loading:** Muestra `IonLoading` mientras carga
- **Error:** Muestra `IonCard` rojo con mensaje de error
- **Vacío:** Muestra mensaje cuando no hay personajes
- **Éxito:** Muestra la lista de personajes

## 📝 Código de Calidad

- ✅ Código TypeScript tipado
- ✅ Comentarios descriptivos
- ✅ Interfaces bien definidas
- ✅ Manejo de errores robusto
- ✅ Estructura modular y escalable