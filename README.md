# RIMAC Seguros - Cotizador de Seguros de Salud

Aplicación web responsive para cotizar seguros de salud de RIMAC. Permite a los usuarios seleccionar un plan de cobertura y obtener un resumen personalizado de su cotización.

## Características Principales

- **Formulario de Cotización**: Captura de documento de identidad y número celular
- **Selección de Planes**: Interfaz intuitiva para elegir entre diferentes opciones de cobertura
- **Resumen Personalizado**: Vista detallada de la cotización con datos del usuario
- **Diseño Responsive**: Optimizado para dispositivos móviles y desktop
- **Consumo de API**: Integración con endpoints para obtener datos del usuario y planes disponibles

## Tecnologías Utilizadas

- **React 19.2.0**: Framework principal para la interfaz de usuario
- **Vite 7.2.2**: Bundler y servidor de desarrollo
- **SCSS**: Preprocessador CSS para estilos modulares
- **Pinia 3.0.4**: Gestión centralizada del estado (store)
- **Axios 1.13.2**: Cliente HTTP para consumir APIs
- **Jest 30.2.0**: Framework de testing
- **React Testing Library**: Utilidades para testing de componentes React

## Instalación

1. **Clonar o descargar el proyecto**
   \`\`\`bash
   git clone <repository-url>
   cd rimac-seguros
   \`\`\`

2. **Instalar dependencias**
   \`\`\`bash
   npm install
   # o
   pnpm install
   \`\`\`

3. **Variables de Entorno** (si es necesario)
   - No se requieren variables de entorno para desarrollo local
   - Todos los endpoints están configurados en `src/services/api.js`

## Ejecución

### Desarrollo
\`\`\`bash
npm run dev
# El proyecto se abrirá en http://localhost:5173
\`\`\`

### Producción
\`\`\`bash
npm run build
npm run preview
\`\`\`

### Testing
\`\`\`bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm test -- --watch

# Ejecutar tests con cobertura
npm test -- --coverage
\`\`\`

## Estructura del Proyecto

\`\`\`
src/
├── components/          # Componentes React reutilizables
│   ├── forms/          # Formulario de cotización
│   ├── plans/          # Componentes de selección de planes
│   ├── summary/        # Resumen de cotización
│   ├── common/         # Header, Footer
│   ├── icons/          # Iconos SVG
│   └── __tests__/      # Tests de componentes
├── views/              # Vistas principales (Desktop/Mobile)
├── stores/             # Zustand stores para estado global
├── services/           # Servicios de API y validación
├── hooks/              # Custom hooks
├── utils/              # Funciones utilitarias
├── styles/             # Estilos globales y variables SCSS
├── constants/          # Constantes de la aplicación
├── types/              # Definiciones TypeScript
└── App.jsx            # Componente raíz
\`\`\`

## Flujo de la Aplicación

1. **Paso 1 - Cotización**: Usuario ingresa su documento y celular, acepta políticas
2. **Paso 2 - Planes**: Se cargan los datos del usuario desde la API y se muestran opciones de planes
3. **Paso 3 - Resumen**: Se muestra un resumen personalizado de la cotización seleccionada

## API Endpoints

### Obtener datos del usuario
\`\`\`
GET https://rimac-front-end-challenge.netlify.app/api/user.json
Respuesta: { name, lastName, birthDay }
\`\`\`

### Obtener planes disponibles
\`\`\`
GET https://rimac-front-end-challenge.netlify.app/api/plans.json
Respuesta: Array de planes con opciones y precios
\`\`\`

## Decisiones Técnicas

### 1. **Gestión de Estado con Pinia**
- Se utilizó Pinia para centralizar el estado de la cotización
- Permite compartir datos entre componentes sin prop drilling
- Facilita el testing de lógica de negocio independiente de componentes

### 2. **Componentes Responsive**
- Se implementaron vistas separadas para Mobile y Desktop
- Hook `useMediaQuery` detecta cambios de tamaño de viewport
- Proporciona mejor experiencia UX en ambas plataformas

### 3. **Consumo de API en Views**
- La lógica de obtención de datos del usuario se ejecuta en `DesktopView` y `MobileView`
- Se realiza después de validar el formulario inicial
- Los datos se almacenan en el store para acceso global

### 4. **Validación de Formularios**
- Servicio centralizado `validation.js` con lógica de validación reutilizable
- Validaciones incluyen: formato de documento, número de celular, aceptación de políticas
- Se valida tanto en cliente como en servidor (recomendado en producción)

### 5. **Estilos Modulares**
- SCSS con variables para tema consistente
- Cada componente tiene su archivo SCSS independiente
- Sistema de grid y flexbox para layouts responsive

### 6. **Testing Strategy**
- **Tests unitarios**: Funciones de validación y utilidades
- **Tests de integración**: Componentes completos con interacciones
- **Tests de stores**: Lógica de estado y mutaciones
- Coverage mínimo: 70% de las funciones críticas

## Testing

### Ejecución de tests

\`\`\`bash
# Todos los tests
npm test

# Test específico
npm test -- QuoteForm.test

# Con cobertura
npm test -- --coverage
\`\`\`

### Archivos de test incluidos

- `src/components/forms/__tests__/QuoteForm.test.jsx` - Tests del formulario
- `src/components/plans/__tests__/DesktopPlan.test.jsx` - Tests de planes
- `src/services/__tests__/validation.test.jsx` - Tests de validación
- `src/services/__tests__/api.test.js` - Tests de API
- `src/stores/__tests__/quoteStore.spec.ts` - Tests del store
- `src/utils/__tests__/formatters.test.js` - Tests de utilidades


