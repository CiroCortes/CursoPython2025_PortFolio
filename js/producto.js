// ========================================
// DATOS DE PRODUCTOS
// ========================================

const products = {
    '1': {
        name: 'Laptop HP Pavilion 15',
        category: 'Laptops',
        icon: 'bi-laptop',
        iconColor: 'text-primary',
        price: 799.99,
        oldPrice: 899.99,
        description: 'La Laptop HP Pavilion 15 es perfecta para profesionales y estudiantes que buscan rendimiento y portabilidad. Equipada con un procesador Intel Core i7 de última generación, 16GB de RAM DDR4 y 512GB de almacenamiento SSD, esta laptop ofrece velocidad excepcional para multitarea y aplicaciones exigentes. Su pantalla Full HD de 15.6 pulgadas proporciona imágenes nítidas y colores vibrantes.',
        badge: 'Nuevo',
        specs: [
            'Procesador: Intel Core i7-12700H',
            'Memoria RAM: 16GB DDR4',
            'Almacenamiento: 512GB SSD NVMe',
            'Pantalla: 15.6" Full HD IPS',
            'Sistema Operativo: Windows 11 Home',
            'Gráficos: Intel Iris Xe Graphics',
            'Batería: Hasta 8 horas de duración',
            'Conectividad: Wi-Fi 6, Bluetooth 5.2'
        ]
    },
    '2': {
        name: 'iPhone 15 Pro',
        category: 'Smartphones',
        icon: 'bi-phone',
        iconColor: 'text-success',
        price: 999.99,
        oldPrice: 1249.99,
        description: 'El iPhone 15 Pro representa la cúspide de la innovación móvil de Apple. Con su chip A17 Pro de 3 nanómetros, ofrece un rendimiento incomparable. La cámara profesional de 48MP te permite capturar fotos impresionantes con detalle extraordinario. Su diseño en titanio no solo es elegante, sino también increíblemente resistente.',
        badge: 'Oferta -20%',
        specs: [
            'Procesador: Apple A17 Pro',
            'Almacenamiento: 256GB',
            'Pantalla: 6.1" Super Retina XDR',
            'Cámara: Sistema Pro de 48MP',
            'Material: Titanio aeroespacial',
            'Batería: Hasta 29 horas de video',
            'Conectividad: 5G, Wi-Fi 6E',
            'Resistencia: IP68 (agua y polvo)'
        ]
    },
    '3': {
        name: 'Audífonos Sony WH-1000XM5',
        category: 'Accesorios',
        icon: 'bi-headphones',
        iconColor: 'text-warning',
        price: 349.99,
        oldPrice: null,
        description: 'Los Sony WH-1000XM5 establecen un nuevo estándar en cancelación de ruido. Con 8 micrófonos y dos procesadores, eliminan el ruido ambiental de forma excepcional. Disfruta de hasta 30 horas de reproducción continua con una calidad de audio Hi-Res impresionante. Perfectos para viajeros frecuentes y audiófilos exigentes.',
        badge: 'Nuevo',
        specs: [
            'Cancelación de ruido: Industria líder',
            'Duración batería: 30 horas',
            'Carga rápida: 3 min = 3 horas',
            'Conectividad: Bluetooth 5.2, NFC',
            'Audio: Hi-Res Audio, LDAC',
            'Confort: Diseño ergonómico premium',
            'Controles: Táctiles intuitivos',
            'Asistente: Google Assistant, Alexa'
        ]
    },
    '4': {
        name: 'Apple Watch Series 9',
        category: 'Wearables',
        icon: 'bi-smartwatch',
        iconColor: 'text-danger',
        price: 399.99,
        oldPrice: 449.99,
        description: 'El Apple Watch Series 9 lleva tu salud y fitness al siguiente nivel. Con el nuevo chip S9, es más rápido y eficiente que nunca. Monitorea tu frecuencia cardíaca, niveles de oxígeno en sangre, y patrones de sueño. La pantalla siempre activa es un 50% más brillante, facilitando su lectura bajo luz solar directa.',
        badge: 'Oferta',
        specs: [
            'Procesador: Chip S9 SiP',
            'Pantalla: Always-On Retina 45mm',
            'Sensores: ECG, Oxígeno en sangre',
            'Monitoreo: Frecuencia cardíaca 24/7',
            'Resistencia: Agua hasta 50m',
            'Batería: Hasta 18 horas',
            'Conectividad: GPS, Cellular',
            'Salud: Detección de caídas, SOS'
        ]
    },
    '5': {
        name: 'iPad Air M2',
        category: 'Tablets',
        icon: 'bi-tablet',
        iconColor: 'text-info',
        price: 649.99,
        oldPrice: null,
        description: 'El iPad Air con chip M2 ofrece un rendimiento excepcional en un diseño ultraportátil. Perfecto para creativos, estudiantes y profesionales. Su pantalla Liquid Retina de 11 pulgadas ofrece colores vibrantes y detalles nítidos. Compatible con Apple Pencil (2da generación) y Magic Keyboard para máxima productividad.',
        badge: 'Nuevo',
        specs: [
            'Procesador: Apple M2',
            'Almacenamiento: 128GB',
            'Pantalla: 11" Liquid Retina',
            'Cámara: 12MP gran angular',
            'Compatibilidad: Apple Pencil (2)',
            'Conectividad: Wi-Fi 6, USB-C',
            'Batería: Hasta 10 horas',
            'Sistema: iPadOS 17'
        ]
    },
    '6': {
        name: 'Teclado Mecánico RGB',
        category: 'Periféricos',
        icon: 'bi-keyboard',
        iconColor: 'text-secondary',
        price: 129.99,
        oldPrice: null,
        description: 'Teclado mecánico gaming de alta gama con switches Cherry MX Red. Retroiluminación RGB personalizable con múltiples efectos. Construcción robusta con placa de aluminio. Ideal para gaming y escritura prolongada con una respuesta táctil excepcional.',
        badge: 'Popular',
        specs: [
            'Switches: Cherry MX Red',
            'Iluminación: RGB personalizable',
            'Construcción: Aluminio premium',
            'Teclas: 104 teclas completas',
            'Conexión: USB-C desmontable',
            'N-Key Rollover: Sí',
            'Reposamuñecas: Magnético incluido',
            'Software: Personalización avanzada'
        ]
    },
    '7': {
        name: 'Mouse Gaming Logitech G502',
        category: 'Periféricos',
        icon: 'bi-mouse',
        iconColor: 'text-primary',
        price: 67.99,
        oldPrice: 79.99,
        description: 'El Logitech G502 es un mouse gaming legendario. Sensor HERO 25K con precisión de hasta 25,600 DPI. 11 botones programables para máxima personalización. Sistema de pesos ajustables para encontrar el balance perfecto. Iluminación RGB LIGHTSYNC sincronizable.',
        badge: 'Oferta -15%',
        specs: [
            'Sensor: HERO 25K',
            'DPI: 100 - 25,600',
            'Botones: 11 programables',
            'Iluminación: RGB LIGHTSYNC',
            'Pesos: Sistema ajustable',
            'Respuesta: 1ms',
            'Durabilidad: 50M clicks',
            'Cable: Trenzado de alta calidad'
        ]
    },
    '8': {
        name: 'Monitor 4K 27"',
        category: 'Monitores',
        icon: 'bi-display',
        iconColor: 'text-success',
        price: 449.99,
        oldPrice: null,
        description: 'Monitor profesional 4K de 27 pulgadas con panel IPS. Ideal para diseño gráfico, edición de video y gaming. Tasa de refresco de 144Hz para una experiencia fluida. HDR10 para colores vibrantes y negros profundos. Puerto USB-C para conectividad versátil.',
        badge: 'Pro',
        specs: [
            'Resolución: 4K (3840x2160)',
            'Panel: IPS 27 pulgadas',
            'Refresco: 144Hz',
            'HDR: HDR10',
            'Puertos: USB-C, HDMI 2.1, DP',
            'Color: 99% sRGB',
            'Ajustes: Altura, pivote, inclinación',
            'Tiempo respuesta: 1ms GtG'
        ]
    }
};

// ========================================
// CARGAR PRODUCTO
// ========================================

function loadProduct() {
    // Obtener ID del producto desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || '1';

    // Obtener datos del producto
    const product = products[productId];

    if (!product) {
        console.error('Producto no encontrado');
        return;
    }

    // Actualizar título de la página
    document.title = `${product.name} - TechStore`;

    // Actualizar breadcrumb
    const breadcrumbTitle = document.getElementById('breadcrumb-title');
    if (breadcrumbTitle) {
        breadcrumbTitle.textContent = product.name;
    }

    // Actualizar icono del producto
    const productIcon = document.getElementById('product-icon');
    if (productIcon) {
        productIcon.className = `bi ${product.icon} display-1 ${product.iconColor} mb-3`;
        productIcon.style.fontSize = '200px';
    }

    // Actualizar badge
    const productBadge = document.getElementById('product-badge');
    if (productBadge) {
        productBadge.textContent = product.badge;
        if (product.badge.includes('Oferta') || product.badge.includes('%')) {
            productBadge.classList.add('badge-sale');
            productBadge.style.background = '#dc3545';
        }
    }

    // Actualizar categoría
    const productCategory = document.getElementById('product-category');
    if (productCategory) {
        productCategory.textContent = product.category;
    }

    // Actualizar título
    const productTitle = document.getElementById('product-title');
    if (productTitle) {
        productTitle.textContent = product.name;
    }

    // Actualizar precios
    const productPrice = document.getElementById('product-price');
    const productOldPrice = document.getElementById('product-old-price');
    
    if (productPrice) {
        productPrice.textContent = formatPrice(product.price);
    }

    if (productOldPrice) {
        if (product.oldPrice) {
            productOldPrice.textContent = formatPrice(product.oldPrice);
            productOldPrice.style.display = 'inline';
        } else {
            productOldPrice.style.display = 'none';
        }
    }

    // Actualizar descripción
    const productDescription = document.getElementById('product-description');
    if (productDescription) {
        productDescription.textContent = product.description;
    }

    // Actualizar especificaciones
    const productSpecs = document.getElementById('product-specs');
    if (productSpecs) {
        productSpecs.innerHTML = product.specs.map(spec => 
            `<li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i>${spec}</li>`
        ).join('');
    }

    // Agregar evento al botón de agregar al carrito
    const addToCartBtn = document.getElementById('add-to-cart-detail');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('quantity').value);
            for (let i = 0; i < quantity; i++) {
                addToCart(productId, product.name, product.price);
            }
        });
    }
}

// ========================================
// CONTROLES DE CANTIDAD
// ========================================

function setupQuantityControls() {
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');

    if (decreaseBtn && increaseBtn && quantityInput) {
        decreaseBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });

        increaseBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value);
            if (value < 99) {
                quantityInput.value = value + 1;
            }
        });
    }
}

// ========================================
// INICIALIZACIÓN
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    loadProduct();
    setupQuantityControls();
});

