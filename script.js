// DOM Elements
const productsContainer = document.getElementById('products-container');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartCount = document.getElementById('cart-count');
const viewCartBtn = document.getElementById('view-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutForm = document.getElementById('checkout-form');
const backToCartBtn = document.getElementById('back-to-cart-btn');
const checkoutFormElement = document.getElementById('checkout-form-element');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

// Cart state
let cart = [];

// Initialize the application
function init() {
    displayProducts(products);
    loadCartFromStorage();
    updateCartUI();
    setupEventListeners();
}

// Display products in the grid
function displayProducts(productsToShow) {
    productsContainer.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        productsContainer.appendChild(productCard);
    });
}

// Set up event listeners
function setupEventListeners() {
    // Add to cart buttons
    productsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
    });
    
    // Cart buttons
    viewCartBtn.addEventListener('click', () => {
        cartModal.style.display = 'flex';
        renderCartItems();
    });
    
    closeCartBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            cartModal.style.display = 'none';
            checkoutForm.style.display = 'block';
        } else {
            showNotification('Your cart is empty. Please add items before checkout.');
        }
    });
    
    backToCartBtn.addEventListener('click', () => {
        checkoutForm.style.display = 'none';
        cartModal.style.display = 'flex';
    });
    
    // Checkout form submission
    checkoutFormElement.addEventListener('submit', (e) => {
        e.preventDefault();
        processOrder();
    });
    
    // Search and filter
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
}

// Filter products based on search and category
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText) || 
                             product.description.toLowerCase().includes(searchText);
        const matchesCategory = category === 'all' || product.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    displayProducts(filteredProducts);
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    
    // Show confirmation
    showNotification(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    renderCartItems();
}

// Update item quantity in cart
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
            renderCartItems();
        }
    }
}

// Render cart items in the modal
function renderCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" data-id="${item.id}" data-change="-1">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" data-id="${item.id}" data-change="1">+</button>
                <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const change = parseInt(e.target.getAttribute('data-change'));
            updateQuantity(productId, change);
        });
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
    
    // Update total
    const total = calculateTotal();
    cartTotalAmount.textContent = total.toFixed(2);
}

// Calculate cart total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart UI (count and total)
function updateCartUI() {
    const totalItems = cart.reduce((count, item) => count + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('medicineCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('medicineCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Show notification
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Process the order
function processOrder() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const paymentMethod = document.getElementById('payment').value;
    
    // In a real application, you would send this data to a server
    // For this demo, we'll just show a confirmation and clear the cart
    
    const orderData = {
        customer: { name, email, address },
        paymentMethod,
        items: cart,
        total: calculateTotal(),
        orderDate: new Date().toISOString()
    };
    
    // Save order to localStorage (for demo purposes)
    localStorage.setItem('lastOrder', JSON.stringify(orderData));
    
    // Clear the cart
    cart = [];
    saveCartToStorage();
    updateCartUI();
    
    // Show success message
    showNotification('Order placed successfully!');
    
    // Reset form
    checkoutFormElement.reset();
    checkoutForm.style.display = 'none';
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);