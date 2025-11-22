// ========================================
// FUNCIONES PRINCIPALES
// ========================================

// Obtener el carrito desde localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Guardar el carrito en localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Actualizar el contador del carrito
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}

// Agregar producto al carrito
function addToCart(productId, productName, productPrice) {
    const cart = getCart();
    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: parseFloat(productPrice),
            quantity: 1
        });
    }

    saveCart(cart);
    showToast();
}

// Mostrar notificación Toast
function showToast() {
    const toastElement = document.getElementById('cartToast');
    if (toastElement) {
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Actualizar contador del carrito al cargar la página
    updateCartCount();

    // Botones "Agregar al Carrito"
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const productName = this.getAttribute('data-name');
            const productPrice = this.getAttribute('data-price');

            addToCart(productId, productName, productPrice);
        });
    });

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animación al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observar las tarjetas de productos
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });

    // Navbar transparente al hacer scroll (opcional)
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        const navbar = document.querySelector('.navbar');
        
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }

        lastScroll = currentScroll;
    });
});

// ========================================
// FUNCIONES AUXILIARES
// ========================================

// Formatear precio
function formatPrice(price) {
    return '$' + parseFloat(price).toFixed(2);
}

// Calcular subtotal del carrito
function calculateSubtotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Calcular impuestos (21%)
function calculateTaxes(subtotal) {
    return subtotal * 0.21;
}

// Calcular envío
function calculateShipping(subtotal) {
    return subtotal >= 50 ? 0 : 10;
}

// Calcular total
function calculateTotal(subtotal, shipping, taxes, discount = 0) {
    return subtotal + shipping + taxes - discount;
}

// ========================================
// EXPORTAR FUNCIONES (si se usan módulos)
// ========================================

// Si usas ES6 modules, puedes descomentar esto:
// export { getCart, saveCart, addToCart, formatPrice };

