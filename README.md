# 🛒 TechStore - E-commerce Frontend

## 📋 Descripción del Proyecto

**TechStore** es una tienda online de productos tecnológicos desarrollada como parte del **Módulo 2** del curso. Este proyecto representa el frontend completo de un e-commerce moderno y profesional, diseñado para ofrecer una experiencia de usuario excepcional.

La tienda incluye un catálogo de productos tecnológicos como laptops, smartphones, accesorios, y más, con funcionalidades completas de navegación, visualización de productos, carrito de compras y páginas de detalles.

## 🚀 Características Principales

### ✨ Funcionalidades Implementadas

- **Página Principal (Home)**
  - Hero section atractivo con llamado a la acción
  - Categorías de productos destacadas
  - Catálogo completo de productos en tarjetas
  - Sección de ofertas especiales
  - Beneficios y garantías de la tienda

- **Barra de Navegación**
  - Navegación completa por todas las secciones
  - Contador de productos en el carrito (actualización en tiempo real)
  - Diseño responsive con menú hamburguesa en móviles
  - Sticky navbar que permanece visible al hacer scroll

- **Tarjetas de Productos**
  - Diseño profesional con animaciones
  - Información clara: nombre, precio, descuentos, calificaciones
  - Botones de acción: Ver detalles y Agregar al carrito
  - Badges visuales (Nuevo, Oferta, etc.)
  - Efectos hover suaves y profesionales

- **Página de Producto Individual**
  - Visualización detallada del producto
  - Galería de imágenes (simulada con iconos)
  - Especificaciones técnicas completas
  - Selector de cantidad
  - Tabs con información adicional (Opiniones, Envío, Garantía)
  - Productos relacionados
  - Sistema de calificaciones con estrellas

- **Carrito de Compras**
  - Vista completa de productos agregados
  - Actualización de cantidades en tiempo real
  - Eliminación individual de productos
  - Cálculo automático de subtotal, envío, impuestos y total
  - Sistema de cupones de descuento
  - Resumen detallado del pedido
  - Productos recomendados
  - Indicadores de beneficios (envío gratis, devoluciones, etc.)

- **Footer Completo**
  - Información de contacto
  - Enlaces de navegación
  - Redes sociales
  - Horarios de atención
  - Copyright y branding

### 🎨 Características de Diseño

- **Diseño Responsive**: Funciona perfectamente en desktop, tablet y móvil
- **Animaciones Suaves**: Transiciones y efectos visuales profesionales
- **Paleta de Colores Moderna**: Gradientes y colores vibrantes
- **Iconografía Consistente**: Bootstrap Icons en toda la aplicación
- **UX Optimizada**: Navegación intuitiva y flujos lógicos
- **Feedback Visual**: Notificaciones toast, efectos hover, estados activos

## 🛠️ Tecnologías Utilizadas

### Frontend Framework & Librerías

- **HTML5**: Estructura semántica y moderna
- **CSS3**: Estilos personalizados con variables CSS
- **Bootstrap 5.3.2**: Framework CSS responsive sin dependencia de jQuery
- **Bootstrap Icons**: Librería completa de iconos

### JavaScript

- **JavaScript ES6+**: Código moderno con funciones flecha, template literals, etc.
- **LocalStorage**: Persistencia del carrito de compras
- **DOM Manipulation**: Interacción dinámica con el usuario
- **Event Listeners**: Manejo de eventos de usuario

### Características Técnicas

- **Sin jQuery**: Bootstrap 5 no requiere jQuery, código 100% vanilla JavaScript
- **Modular**: Código organizado en archivos separados por funcionalidad
- **Responsive Design**: Mobile-first approach
- **CSS Custom Properties**: Variables CSS para fácil personalización
- **Progressive Enhancement**: Funcionalidad básica sin JavaScript

## 📁 Estructura del Proyecto

```
portafolio_solitario_modulos/
│
├── index.html              # Página principal con catálogo
├── producto.html           # Página de detalles de producto
├── carrito.html           # Página del carrito de compras
│
├── css/
│   └── styles.css         # Estilos personalizados
│
├── js/
│   ├── main.js            # Funciones principales y manejo del carrito
│   ├── producto.js        # Lógica de la página de producto
│   └── carrito.js         # Lógica del carrito de compras
│
└── README.md              # Este archivo
```

## 🎯 Funcionalidades Destacadas

### Sistema de Carrito de Compras

El carrito de compras es completamente funcional con las siguientes características:

- **Persistencia**: Los productos permanecen en el carrito incluso al cerrar el navegador
- **Actualización en Tiempo Real**: El contador se actualiza automáticamente
- **Gestión Completa**: Agregar, modificar cantidad, eliminar productos
- **Cálculos Automáticos**: Subtotal, envío, impuestos (21%), total
- **Envío Gratis**: Automático en compras superiores a $50

### Sistema de Cupones

Cupones de descuento implementados (ejemplos):
- `DESCUENTO10`: $10 de descuento
- `TECH25`: $25 de descuento
- `VERANO20`: $20 de descuento

### Catálogo de Productos

8 productos tecnológicos completos con:
- Especificaciones técnicas detalladas
- Precios con descuentos
- Calificaciones de usuarios
- Categorías organizadas

## 🎨 Paleta de Colores

```css
--primary-color: #0d6efd    /* Azul principal */
--secondary-color: #6c757d  /* Gris secundario */
--success-color: #198754    /* Verde éxito */
--warning-color: #ffc107    /* Amarillo advertencia */
--danger-color: #dc3545     /* Rojo peligro */
--info-color: #0dcaf0       /* Cian información */
```

## 🌐 Navegación del Sitio

1. **Inicio** (`index.html`): Landing page con catálogo completo
2. **Productos**: Scroll a la sección de productos
3. **Detalles**: Click en "Ver Detalles" de cualquier producto
4. **Carrito**: Click en el icono del carrito en la navbar

## 💾 Almacenamiento de Datos

Los datos se almacenan en el navegador usando **LocalStorage**:

```javascript
// Estructura del carrito
{
  "cart": [
    {
      "id": "1",
      "name": "Laptop HP Pavilion 15",
      "price": 799.99,
      "quantity": 2
    }
  ]
}
```

## 📱 Responsive Design

El sitio es completamente responsive con breakpoints:

- **Desktop**: >= 1200px
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🚀 Cómo Usar

### Instalación Local

1. Clona o descarga este repositorio
2. Abre `index.html` en tu navegador web
3. ¡Navega y explora!

### Uso en Servidor

1. Sube todos los archivos a tu servidor web
2. Asegúrate de mantener la estructura de carpetas
3. Accede a `index.html` desde tu dominio

## ✅ Requisitos Cumplidos del Módulo 2

- ✅ Barra de navegación con links funcionales
- ✅ Productos listados en tarjetas profesionales
- ✅ Botones de compra en cada producto
- ✅ Link y funcionalidad del carrito de compras
- ✅ Footer completo con información de la tienda
- ✅ Página de descripción detallada del producto
- ✅ Diseño responsive y profesional
- ✅ Implementación con Bootstrap 5
- ✅ Personalización con CSS
- ✅ Funcionalidad con JavaScript vanilla

## 🔄 Próximas Mejoras (Módulos Futuros)

- Backend con base de datos
- Sistema de autenticación de usuarios
- Proceso de checkout completo
- Pasarela de pago real
- Panel de administración
- Sistema de reseñas y calificaciones
- Búsqueda y filtros avanzados
- Comparador de productos

## 👨‍💻 Autor

Proyecto desarrollado como parte del curso de Python 2025 - Módulo 2: Desarrollo Web

## 📄 Licencia

Este proyecto es parte de un curso educativo.

---

## 🎓 Aprendizajes del Módulo 2

Durante el desarrollo de este proyecto se aplicaron los siguientes conceptos:

- HTML5 semántico y accesible
- CSS3 avanzado con Flexbox y Grid
- Bootstrap 5 y su sistema de componentes
- JavaScript ES6+ moderno
- Manipulación del DOM
- LocalStorage y persistencia de datos
- Diseño responsive Mobile-First
- UX/UI best practices
- Organización de código y estructura de proyectos

---

**¡Gracias por visitar TechStore!** 🚀

