# MyPokedex �

Aplicación móvil hecha con [Expo](https://expo.dev) y [Expo Router](https://docs.expo.dev/router/introduction) que combina un explorador de Pokémon (consumiendo la [PokéAPI](https://pokeapi.co)) con un formulario para crear tu perfil de entrenador.

## 📑 Descripción de los tabs

La navegación principal usa una barra de pestañas (tabs) con dos secciones:

### 1. Pokédex 🌍

Pestaña principal para explorar Pokémon.

- Muestra un listado infinito de Pokémon obtenidos desde la PokéAPI (se cargan más resultados automáticamente al llegar al final de la lista).
- Permite refrescar la lista con el gesto de "deslizar hacia abajo" (pull to refresh).
- Al tocar un Pokémon se abre un detalle (modal) con su imagen, altura, peso y tipos.
- Incluye estados de carga, error y opción de reintentar cuando falla la petición.

### 2. Perfil de entrenador 👤

Pestaña para crear y visualizar tu perfil de entrenador mediante un formulario por pasos.

- Formulario dividido en 2 pasos (Paso 1 y Paso 2) con validaciones.
- Al completarlo se genera una tarjeta de entrenador (Trainer Card) con tus datos.
- El estado del entrenador se guarda con [Zustand](https://github.com/pmndrs/zustand), por lo que se mantiene mientras usas la app.
- Incluye la opción de reiniciar el perfil para volver a llenar el formulario.

## 🛠️ Tecnologías principales

- **Expo** `~54` + **Expo Router** (navegación basada en archivos)
- **React Native** `0.81`
- **TanStack React Query** para el manejo de peticiones y caché de datos
- **Zustand** para el estado global del entrenador
- **Yup** para la validación del formulario
- **Axios** para las peticiones HTTP

## 🚀 Cómo levantar el proyecto localmente

### Requisitos previos

- [Node.js](https://nodejs.org/) (versión LTS recomendada)
- npm (incluido con Node.js)
- La app [Expo Go](https://expo.dev/go) en tu celular, o un emulador de Android / simulador de iOS

### Pasos

1. Instala las dependencias

   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo

   ```bash
   npm start
   ```

   Este comando ejecuta internamente `expo start`. También puedes usar directamente:

   ```bash
   npx expo start
   ```

3. Abre la aplicación

   Una vez iniciado, en la terminal verás un código QR y varias opciones. Puedes abrir la app en:
   - **Expo Go**: escanea el código QR con tu celular (Android desde la app Expo Go, iOS desde la cámara).
   - **Emulador de Android**: presiona la tecla `a` en la terminal.
   - **Simulador de iOS**: presiona la tecla `i` en la terminal (solo en macOS).
   - **Navegador web**: presiona la tecla `w` en la terminal.

### Comandos disponibles

| Comando           | Descripción                                          |
| ----------------- | ---------------------------------------------------- |
| `npm start`       | Inicia el servidor de desarrollo de Expo             |
| `npm run android` | Inicia la app directamente en un emulador de Android |
| `npm run ios`     | Inicia la app directamente en un simulador de iOS    |
| `npm run web`     | Inicia la app en el navegador web                    |
| `npm run lint`    | Ejecuta el linter (ESLint) del proyecto              |

## 📂 Estructura del proyecto

```
src/
└── app/
    ├── (tabs)/
    │   ├── _layout.tsx          # Configuración de la barra de tabs
    │   ├── index.tsx            # Pantalla inicial (redirección al tab por defecto)
    │   ├── pokedex.tsx          # Tab Pokédex
    │   └── profile.tsx          # Tab Perfil de entrenador
    ├── components/
    │   └── FormSteps/           # Componentes del formulario por pasos
    │       ├── Step1.tsx        # Paso 1 del formulario
    │       ├── Step2.tsx        # Paso 2 del formulario
    │       ├── TrainerCard.tsx  # Tarjeta de entrenador generada
    │       └── validation.ts    # Esquemas de validación (Yup)
    ├── hooks/
    │   ├── useGetPokemons.ts    # Hook para obtener Pokémon de la API
    │   └── useHandleProfile.ts  # Hook para manejar el perfil de entrenador
    ├── store/
    │   └── trainerStore.ts      # Estado global del entrenador (Zustand)
    └── _layout.tsx              # Layout raíz de la app
```

## 📚 Más información

- [Documentación de Expo](https://docs.expo.dev/)
- [Documentación de Expo Router](https://docs.expo.dev/router/introduction)
- [PokéAPI](https://pokeapi.co/docs/v2)
