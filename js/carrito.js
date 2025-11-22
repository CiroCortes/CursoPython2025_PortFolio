// ========================================
// RENDERIZAR CARRITO
// ========================================

function renderCart() {
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartWithItems = document.getElementById('cart-with-items');

    // Si el carrito está vacío
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartWithItems) cartWithItems.style.display = 'none';
        return;
    }

    // Si hay productos en el carrito
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartWithItems) cartWithItems.style.display = 'block';

    // Limpiar contenedor
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';

        // Renderizar cada producto
        cart.forEach((item, index) => {
            const itemElement = createCartItemElement(item, index);
            cartItemsContainer.appendChild(itemElement);
        });
    }

    // Actualizar resumen
    updateCartSummary();
}

// ========================================
// CREAR ELEMENTO DE PRODUCTO
// ========================================

function createCartItemElement(item, index) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    
    const icon = getProductIcon(item.id);
    
    itemDiv.innerHTML = `
        <div class="row align-items-center">
            <div class="col-md-2 col-3 mb-3 mb-md-0">
                <div class="cart-item-img">
                    <i class="bi ${icon} fs-1 text-primary"></i>
                </div>
            </div>
            <div class="col-md-3 col-9 mb-3 mb-md-0">
                <h6 class="mb-1">${item.name}</h6>
                <p class="text-muted small mb-0">Código: #${item.id}</p>
            </div>
            <div class="col-md-2 col-4 text-center mb-3 mb-md-0">
                <h6 class="text-primary mb-0">${formatPrice(item.price)}</h6>
            </div>
            <div class="col-md-3 col-4 mb-3 mb-md-0">
                <div class="quantity-controls justify-content-center">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">
                        <i class="bi bi-dash"></i>
                    </button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">
                        <i class="bi bi-plus"></i>
                    </button>
                </div>
            </div>
            <div class="col-md-2 col-4 text-end">
                <h6 class="text-dark mb-2">${formatPrice(item.price * item.quantity)}</h6>
                <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${index})">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            </div>
        </div>
    `;

    return itemDiv;
}

// ========================================
// OBTENER ICONO DEL PRODUCTO
// ========================================

function getProductIcon(productId) {
    const icons = {
        '1': 'bi-laptop',
        '2': 'bi-phone',
        '3': 'bi-headphones',
        '4': 'bi-smartwatch',
        '5': 'bi-tablet',
        '6': 'bi-keyboard',
        '7': 'bi-mouse',
        '8': 'bi-display'
    };
    return icons[productId] || 'bi-box';
}

// ========================================
// ACTUALIZAR CANTIDAD
// ========================================

function updateQuantity(index, change) {
    const cart = getCart();
    
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        saveCart(cart);
        renderCart();
    }
}

// ========================================
// ELIMINAR DEL CARRITO
// ========================================

function removeFromCart(index) {
    const cart = getCart();
    
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        cart.splice(index, 1);
        saveCart(cart);
        renderCart();
    }
}

// ========================================
// ACTUALIZAR RESUMEN
// ========================================

function updateCartSummary() {
    const cart = getCart();
    const subtotal = calculateSubtotal(cart);
    const shipping = calculateShipping(subtotal);
    const taxes = calculateTaxes(subtotal);
    const total = calculateTotal(subtotal, shipping, taxes);

    // Actualizar valores en el DOM
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxesElement = document.getElementById('taxes');
    const totalElement = document.getElementById('total');

    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (shippingElement) {
        shippingElement.textContent = shipping === 0 ? 'GRATIS' : formatPrice(shipping);
        if (shipping === 0) {
            shippingElement.classList.add('text-success', 'fw-bold');
        }
    }
    if (taxesElement) taxesElement.textContent = formatPrice(taxes);
    if (totalElement) totalElement.textContent = formatPrice(total);
}

// ========================================
// APLICAR CUPÓN
// ========================================

function applyCoupon() {
    const couponInput = document.getElementById('coupon-input');
    const couponCode = couponInput.value.trim().toUpperCase();

    // Cupones válidos (esto sería mejor manejarlo en el backend)
    const validCoupons = {
        'DESCUENTO10': 10,
        'TECH25': 25,
        'VERANO20': 20
    };

    if (validCoupons[couponCode]) {
        const discount = validCoupons[couponCode];
        alert(`¡Cupón aplicado! Descuento de $${discount} activado.`);
        
        // Aquí podrías guardar el descuento en localStorage
        localStorage.setItem('discount', discount);
        
        // Actualizar el resumen (necesitarías modificar updateCartSummary para incluir descuentos)
        updateCartSummary();
    } else {
        alert('Cupón inválido. Por favor verifica el código.');
    }
}

// ========================================
// PROCEDER AL PAGO
// ========================================

function proceedToCheckout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de continuar.');
        return;
    }

    alert('¡Función de pago en desarrollo! En una aplicación real, aquí se procesaría el pago.');
    
    // Aquí normalmente redirigirías a una página de checkout
    // window.location.href = 'checkout.html';
}

// ========================================
// LIMPIAR CARRITO
// ========================================

function clearCart() {
    if (confirm('¿Estás seguro de que deseas vaciar todo el carrito?')) {
        localStorage.removeItem('cart');
        localStorage.removeItem('discount');
        saveCart([]);
        renderCart();
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Renderizar el carrito al cargar la página
    renderCart();

    // Botón de aplicar cupón
    const applyCouponBtn = document.getElementById('apply-coupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }

    // Enter en el input del cupón
    const couponInput = document.getElementById('coupon-input');
    if (couponInput) {
        couponInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyCoupon();
            }
        });
    }

    // Botón de checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
});

