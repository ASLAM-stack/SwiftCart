
const API_BASE = 'https://fakestoreapi.com';
let allProducts = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const itemsContainer = document.getElementById('products-container');
const categoryContainer = document.getElementById('categories-container');
const cartCountElement = document.getElementById('cart-count');
const cartModal = document.getElementById('cart_modal');
const productModal = document.getElementById('product_modal');
const trendingContainer = document.getElementById('trending-products-container');

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    fetchCategories();
    fetchProducts(); // Fetch all initially
});

// Fetch Categories
async function fetchCategories() {
    try {
        const res = await fetch(`${API_BASE}/products/categories`);
        const categories = await res.json();
        renderCategories(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
        categoryContainer.innerHTML = '<p class="text-red-500">Failed to load categories.</p>';
    }
}

// Render Categories
function renderCategories(categories) {
    categoryContainer.innerHTML = '';

    // "All" Button
    const allBtn = document.createElement('button');
    allBtn.className = 'btn btn-sm btn-active category-btn'; // Default active
    allBtn.innerText = 'All';
    allBtn.onclick = () => filterProducts('all', allBtn);
    categoryContainer.appendChild(allBtn);

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-sm btn-outline category-btn capitalize';
        btn.innerText = cat;
        btn.onclick = () => filterProducts(cat, btn);
        categoryContainer.appendChild(btn);
    });
}

// Fetch All Products
async function fetchProducts() {
    try {
        itemsContainer.innerHTML = '<div class="col-span-full text-center py-10"><span class="loading loading-spinner loading-lg text-primary"></span></div>';
        const res = await fetch(`${API_BASE}/products`);
        allProducts = await res.json();
        renderProducts(allProducts);
        renderTrending(allProducts); // Render trending from the same data to save API calls or separate call
    } catch (error) {
        console.error('Error fetching products:', error);
        itemsContainer.innerHTML = '<p class="text-red-500 col-span-full text-center">Failed to load products.</p>';
    }
}


// Filter Products
async function filterProducts(category, btnElement) {
    // Update Active State
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('btn-active');
        btn.classList.add('btn-outline');
    });
    btnElement.classList.add('btn-active');
    btnElement.classList.remove('btn-outline');

    itemsContainer.innerHTML = '<div class="col-span-full text-center py-10"><span class="loading loading-spinner loading-lg text-primary"></span></div>';

    if (category === 'all') {
        renderProducts(allProducts);
    } else {
        // Option 1: Filter from local allProducts (faster)
        // const filtered = allProducts.filter(p => p.category === category);
        // renderProducts(filtered);

        // Option 2: Fetch from API as per requirement "On clicking a category: load products of that specific category"
        try {
            const res = await fetch(`${API_BASE}/products/category/${category}`);
            const data = await res.json();
            renderProducts(data);
        } catch (error) {
            console.error('Error fetching category products:', error);
        }
    }
}

// Render Products
function renderProducts(products) {
    itemsContainer.innerHTML = '';

    if (products.length === 0) {
        itemsContainer.innerHTML = '<p class="col-span-full text-center text-gray-500">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card bg-base-100 shadow-md hover:shadow-xl transition-shadow border border-gray-100 flex flex-col h-full';
        card.innerHTML = `
            <figure class="px-4 pt-4 h-48 flex items-center justify-center bg-white cursor-pointer" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.title}" class="max-h-full object-contain hover:scale-105 transition-transform duration-300" />
            </figure>
            <div class="card-body p-4 flex-grow">
                <div class="badge badge-ghost mb-2 text-xs truncate max-w-full">${product.category}</div>
                <h2 class="card-title text-sm font-bold line-clamp-2 h-10 mb-2" title="${product.title}">
                    ${product.title}
                </h2>
                <div class="flex items-center gap-1 mb-2 text-yellow-500 text-sm">
                   ${getStarRating(product.rating.rate)} <span class="text-gray-400 text-xs">(${product.rating.count})</span>
                </div>
                <div class="mt-auto flex items-center justify-between pt-2">
                    <span class="text-lg font-bold text-primary">$${product.price}</span>
                    <div class="flex gap-2">
                         <button class="btn btn-sm btn-ghost btn-circle tooltip flex items-center justify-center" data-tip="View Details" onclick="openProductModal(${product.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                         </button>
                         <button class="btn btn-sm btn-primary btn-circle tooltip flex items-center justify-center" data-tip="Add to Cart" onclick="addToCart(${product.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                         </button>
                    </div>
                </div>
            </div>
        `;
        itemsContainer.appendChild(card);
    });
}

// Render Trending (Random 3 or Top Rated logic)
function renderTrending(products) {
    if (!trendingContainer) return;

    // Sort by rating count/rate for "popularity" simulation
    const trending = [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 3);

    trendingContainer.innerHTML = '';
    trending.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card bg-base-100 shadow-md border border-gray-100 flex flex-col h-full';
        card.innerHTML = `
            <figure class="px-4 pt-4 h-48 flex items-center justify-center bg-white">
                <img src="${product.image}" alt="${product.title}" class="max-h-full object-contain" />
            </figure>
            <div class="card-body p-4 text-center">
                 <h2 class="text-sm font-bold truncate w-full mb-1">${product.title}</h2>
                 <p class="text-primary font-bold">$${product.price}</p>
                 <div class="card-actions justify-center mt-2">
                    <button class="btn btn-sm btn-outline btn-primary" onclick="openProductModal(${product.id})">View Details</button>
                 </div>
            </div>
        `;
        trendingContainer.appendChild(card);
    });
}

// Helper: Star Rating HTML
function getStarRating(rate) {
    const stars = Math.round(rate);
    let html = '';
    for (let i = 0; i < 5; i++) {
        if (i < stars) {
            html += '<svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
        } else {
            html += '<svg class="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
        }
    }
    return html;
}

// Open Product Modal
async function openProductModal(id) {
    // Show temporary content or loader
    document.getElementById('modal-title').innerText = "Loading...";
    productModal.showModal();

    // Find product from memory first
    let product = allProducts.find(p => p.id === id);
    if (!product) {
        try {
            const res = await fetch(`${API_BASE}/products/${id}`);
            product = await res.json();
        } catch (e) {
            console.error(e);
            return;
        }
    }

    // Populate Modal
    document.getElementById('modal-img').src = product.image;
    document.getElementById('modal-title').innerText = product.title;
    document.getElementById('modal-desc').innerText = product.description;
    document.getElementById('modal-price').innerText = `$${product.price}`;
    document.getElementById('modal-category').innerText = product.category;
    document.getElementById('modal-rating').innerHTML = getStarRating(product.rating.rate);
    document.getElementById('modal-rating-text').innerText = `(${product.rating.rate} / 5)`;

    // Update Add to Cart button in modal
    const addBtn = productModal.querySelector('button[onclick="addToCartFromModal()"]');
    addBtn.onclick = () => {
        addToCart(product.id);
        productModal.close();
    };
}

// Add to Cart
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    if (product) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1; // Increase quantity if already in cart
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartCount();
        saveCart();

        // Visual feedback
        const toast = document.createElement('div');
        toast.className = 'toast toast-end z-50';
        toast.innerHTML = `<div class="alert alert-success text-white"><span>Added to cart.</span></div>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2000);
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.innerText = count;
}

// Toggle/Show Cart Modal
function toggleCartModal() {
    renderCartItems();
    cartModal.showModal();
}

// Render Cart Items
function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-500 py-8">Your cart is empty.</p>';
        totalEl.innerText = '$0.00';
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'flex items-center gap-4 mb-4 border-b pb-2';
        div.innerHTML = `
            <img src="${item.image}" class="w-12 h-12 object-contain" />
            <div class="flex-grow">
                <h4 class="font-bold text-sm truncate w-40">${item.title}</h4>
                <p class="text-xs text-gray-500">$${item.price} x ${item.quantity}</p>
            </div>
            <div class="font-bold text-primary">$${(item.price * item.quantity).toFixed(2)}</div>
            <button class="btn btn-xs btn-circle btn-error text-white" onclick="removeFromCart(${index})">✕</button>
        `;
        container.appendChild(div);
    });

    totalEl.innerText = `$${total.toFixed(2)}`;
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCartItems();
}

// Checkout (just clears cart for now)
function checkout() {
    if (cart.length === 0) return;
    alert('Thank you for your purchase!');
    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
    cartModal.close(); // Not strictly needed if form submits, but explicit clear is good
}

// Smooth Scroll / Section Toggle (Simple implementation)
function showSection(sectionId) {
    // For now, since it's a single page, scrolling to top is "home"
    if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
