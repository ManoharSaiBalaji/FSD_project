// Product Data
const products = [
    {
        id: 1,
        name: "Aura Smartwatch Pro",
        category: "wearables",
        price: 249.99,
        rating: 4.8,
        reviews: 124,
        image: "images/smartwatch.png"
    },
    {
        id: 2,
        name: "Sonic Quiet Noise-Canceling",
        category: "audio",
        price: 299.00,
        rating: 4.9,
        reviews: 312,
        image: "images/headphones.png"
    },
    {
        id: 3,
        name: "Nomad Canvas Backpack",
        category: "bags",
        price: 89.50,
        rating: 4.6,
        reviews: 89,
        image: "images/backpack.png"
    },
    {
        id: 4,
        name: "Lumina Mirrorless Alpha",
        category: "electronics",
        price: 899.99,
        rating: 4.7,
        reviews: 56,
        image: "images/camera.png"
    },
    {
        id: 5,
        name: "Aura Fit Band",
        category: "wearables",
        price: 49.99,
        rating: 4.5,
        reviews: 210,
        image: "images/smartwatch.png"
    },
    {
        id: 6,
        name: "Sonic Earbuds X",
        category: "audio",
        price: 149.00,
        rating: 4.8,
        reviews: 430,
        image: "images/headphones.png"
    },
    {
        id: 7,
        name: "Urban Daypack",
        category: "bags",
        price: 65.00,
        rating: 4.4,
        reviews: 75,
        image: "images/backpack.png"
    },
    {
        id: 8,
        name: "Lumina Compact Flash",
        category: "electronics",
        price: 129.99,
        rating: 4.6,
        reviews: 42,
        image: "images/camera.png"
    },
    {
        id: 9,
        name: "Aura Smartwatch Classic",
        category: "wearables",
        price: 199.99,
        rating: 4.7,
        reviews: 118,
        image: "images/smartwatch.png"
    },
    {
        id: 10,
        name: "Sonic Studio Headphones",
        category: "audio",
        price: 349.00,
        rating: 4.9,
        reviews: 156,
        image: "images/headphones.png"
    }
];

// State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const toast = document.getElementById('toast');

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 3rem;">No products found.</div>';
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" loading="lazy" alt="${product.name}">
            </div>
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-rating">
                <i class="fa-solid fa-star"></i>
                <span>${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-footer">
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-plus"></i> Add
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Format Currency
function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showToast(`Added ${product.name} to cart!`);
    
    // Animate badge
    cartBadge.classList.add('bump');
    setTimeout(() => {
        cartBadge.classList.remove('bump');
    }, 300);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Update Sidebar
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
        cartTotalPrice.textContent = '$0.00';
    } else {
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;
        
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            cartItem.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${formatCurrency(item.price)}</div>
                    <div class="cart-item-controls">
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <input type="text" class="qty-input" value="${item.quantity}" readonly>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Remove item">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        cartTotalPrice.textContent = formatCurrency(totalPrice);
    }
}

// Toggle Cart Sidebar
function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('show');
    
    // Prevent body scrolling when cart is open
    if (cartSidebar.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Close Cart
function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
    document.body.style.overflow = '';
}

// Show Toast
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Filter Products
function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Search Products
function searchProducts(query) {
    const searchTerm = query.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
    
    // Reset filters
    filterBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');
}

// Event Listeners
cartBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Handle Active State
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        // Filter Data
        const category = e.target.getAttribute('data-filter');
        filterProducts(category);
        
        // Clear search
        searchInput.value = '';
    });
});

searchInput.addEventListener('input', (e) => {
    searchProducts(e.target.value);
});

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();
});
