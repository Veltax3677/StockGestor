# 📦 Gestor de Stock - Aplicación Móvil

Una aplicación móvil simple y funcional para gestionar inventario pequeño o expansible, completamente en español.

## ✨ Características

### 🎯 Funcionalidades Principales
- **Gestión completa de productos**: Agregar, editar y eliminar productos
- **Categorización**: Organiza productos por categorías (Alimentación, Bebidas, Limpieza, etc.)
- **Ordenamiento**: Ordena por nombre, categoría o cantidad
- **Filtrado**: Filtra productos por categoría
- **Alertas de stock bajo**: Notificaciones automáticas cuando el stock está bajo
- **Almacenamiento persistente**: Los datos se guardan localmente en tu dispositivo

### 🎨 Diseño y UX
- **Diseño móvil optimizado**: Interfaz responsive perfecta para móviles
- **Tarjetas visuales claras**: Cada sección está separada en tarjetas distintivas
- **Botones con colores distintivos**: 
  - 🟢 Verde para "Agregar"
  - 🟠 Naranja para "Actualizar"  
  - ⚫ Gris para "Cancelar"
  - 🔴 Rojo para "Eliminar"
- **Selección visual**: Los productos seleccionados cambian de color de fondo
- **Alertas claras**: Modales informativos para todas las acciones
- **Indicadores de estado**: Iconos y colores para mostrar el estado del stock

### 🔔 Sistema de Notificaciones
- Alertas automáticas cuando el stock está en el nivel mínimo o por debajo
- Indicadores visuales en productos con stock bajo
- Notificaciones agrupadas para múltiples productos

## 🚀 Instalación y Uso

### Instalación
1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en un navegador web
3. Para usar como app móvil, abre en el navegador de tu teléfono y agrega a pantalla de inicio

### Uso Básico

#### Agregar un Producto
1. Completa el formulario en la tarjeta "Agregar/Editar Producto"
2. Rellena: Nombre, Categoría, Cantidad actual, Stock mínimo
3. Presiona el botón verde "Agregar"

#### Editar un Producto
1. Haz clic en el ícono ✏️ del producto que quieres editar
2. El formulario se llenará automáticamente con los datos del producto
3. Modifica los campos necesarios
4. Presiona el botón naranja "Actualizar"

#### Eliminar un Producto
1. Haz clic en el ícono 🗑️ del producto que quieres eliminar
2. Confirma la eliminación en el modal que aparece

#### Ordenar y Filtrar
- **Ordenar**: Usa el menú "Ordenar por" para cambiar el orden (Nombre, Categoría, Cantidad)
- **Filtrar**: Usa el menú "Filtrar" para mostrar solo productos de una categoría específica

#### Seleccionar Productos
- Haz clic en cualquier producto para seleccionarlo
- El fondo cambiará de color para indicar la selección
- Haz clic nuevamente para deseleccionar

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño moderno con gradientes, animaciones y responsive design
- **JavaScript ES6+**: Funcionalidad completa con clases y módulos
- **PWA**: Aplicación web progresiva instalable
- **LocalStorage**: Persistencia de datos local

## 📱 Características Móviles

### Progressive Web App (PWA)
- **Instalable**: Se puede instalar como app nativa en dispositivos móviles
- **Funciona offline**: Funcionalidad básica disponible sin conexión
- **Responsive**: Se adapta a cualquier tamaño de pantalla
- **Touch-friendly**: Botones y elementos optimizados para touch

### Optimizaciones Móviles
- Viewport optimizado para móviles
- Botones con tamaño mínimo de 44px para fácil toque
- Gestos intuitivos y navegación móvil
- Carga rápida y rendimiento optimizado

## 🎨 Personalización

### Categorías
Las categorías predefinidas incluyen:
- Alimentación
- Bebidas  
- Limpieza
- Electrónicos
- Ropa
- Herramientas
- Otros

Puedes modificar las categorías editando las opciones en el archivo `index.html`.

### Colores y Estilos
Los colores principales se pueden modificar en `styles.css`:
- Azul primario: `#2563eb`
- Verde (Agregar): `#10b981`
- Naranja (Actualizar): `#f59e0b`
- Rojo (Eliminar): `#ef4444`

## 🔧 Datos y Respaldo

### Almacenamiento Local
- Los datos se guardan automáticamente en el navegador
- No se requiere conexión a internet para el funcionamiento básico
- Los datos persisten entre sesiones

### Funciones Avanzadas (Disponibles en el código)
- `exportData()`: Exportar datos como archivo JSON
- `importData(file)`: Importar datos desde archivo JSON
- `addSampleData()`: Agregar datos de ejemplo para pruebas

## 🎯 Casos de Uso Ideales

- **Pequeños negocios**: Tiendas, restaurantes, cafeterías
- **Hogar**: Gestión de despensa y productos domésticos
- **Oficinas**: Control de suministros y materiales
- **Talleres**: Inventario de herramientas y repuestos
- **Eventos**: Control de materiales y suministros

## 🌟 Características Destacadas

### Interfaz Intuitiva
- **Header fijo**: "📦 Gestor de Stock" siempre visible
- **Tarjetas separadas**: Entrada de datos, controles y lista de productos claramente diferenciados
- **Feedback visual**: Animaciones y transiciones suaves
- **Estados claros**: Indicadores visuales para stock bajo, selección, etc.

### Experiencia de Usuario
- **Confirmaciones**: Todos los cambios importantes requieren confirmación
- **Mensajes informativos**: Feedback claro para todas las acciones
- **Navegación fluida**: Scroll automático al editar productos
- **Atajos de teclado**: Presiona Escape para cancelar acciones

### Robustez
- **Validación de datos**: Previene errores de entrada
- **Manejo de errores**: Gestión elegante de problemas
- **Nombres únicos**: Previene productos duplicados
- **Persistencia segura**: Manejo de errores de almacenamiento

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo licencia libre para uso personal y comercial.

---

**¡Disfruta gestionando tu inventario de manera fácil y eficiente! 📦✨**
