# Sistema de Administración de Peluquería

Este es un sistema completo de administración para peluquerías desarrollado en Angular 19 con componentes standalone.

## Características

### 🏠 **Home Dashboard**
- Vista principal con calendario de citas del día
- Indicador de aforo actual
- Menú hamburguesa con navegación a todas las secciones
- Métricas rápidas del día

### 📅 **Gestión de Citas**
- CRUD completo de citas (Crear, Leer, Actualizar, Eliminar)
- Estados: Confirmado, No Confirmado, No Asistirá, Atendido
- Información detallada: cliente, hora, servicio, valor
- Vista detallada con timeline del día
- Métricas de ocupación e ingresos

### 💇 **Gestión de Servicios**
- Catálogo completo de servicios
- Categorías: Cortes, Tintes, Skin Care
- Clasificación por género: Hombre, Mujer
- Control de estado activo/inactivo
- Gestión de precios

### 📊 **Estadísticas de Aforo**
- Gráficas interactivas de barras
- Vistas: Diaria, Semanal, Mensual
- Métricas de promedio, total de citas y picos máximos
- Indicadores de estado por colores

## Estructura del Proyecto

```
src/
├── app/
│   ├── app.ts              # Componente principal
│   ├── app.html            # Template principal
│   ├── app.routes.ts       # Configuración de rutas
│   └── app.css             # Estilos globales
└── components/
    ├── home/               # Dashboard principal
    ├── citas/              # Gestión y detalle de citas
    ├── servicios/          # Gestión de servicios
    └── estadisticas/       # Gráficas y métricas
```

## Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   ng serve
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:4200
   ```

## Navegación

- **/** → Redirige al Home
- **/home** → Dashboard principal
- **/gestion-citas** → Gestión de citas
- **/citas-detalle** → Vista detallada de citas del día
- **/gestion-servicios** → Gestión de servicios
- **/estadisticas** → Estadísticas de aforo

## Funcionalidades Principales

### Dashboard Home
- Tarjetas interactivas para acceso rápido
- Contador de citas del día
- Indicador de aforo actual
- Menú lateral deslizable

### Gestión de Citas
- Tabla con todas las citas
- Modal para crear/editar citas
- Estados con colores distintivos
- Filtros y búsqueda

### Vista Detallada de Citas
- Timeline cronológico del día
- Cambio de estados en tiempo real
- Métricas de ocupación e ingresos
- Información completa de cada cita

### Gestión de Servicios
- Catálogo organizado por categorías
- Toggle de estado activo/inactivo
- Badges de categoría y género
- Gestión de precios

### Estadísticas
- Gráficas de barras animadas
- Cambio entre vistas temporales
- Métricas calculadas automáticamente
- Tabla de datos detallados

## Tecnologías Utilizadas

- **Angular 19** - Framework principal
- **TypeScript** - Lenguaje de programación
- **CSS3** - Estilos y animaciones
- **Componentes Standalone** - Arquitectura moderna de Angular
- **Router** - Navegación entre vistas

## Características Técnicas

- **Responsive Design** - Adaptable a diferentes dispositivos
- **Componentes Standalone** - Sin necesidad de módulos
- **Animaciones CSS** - Transiciones suaves
- **Estados Reactivos** - Actualización en tiempo real
- **Tipado Fuerte** - Interfaces TypeScript para todos los datos

## Próximas Mejoras

- Integración con backend/API
- Autenticación de usuarios
- Notificaciones push
- Exportación de reportes
- Calendario interactivo
- Sistema de reservas online

---

**Desarrollado para la gestión eficiente de peluquerías y salones de belleza** ✨