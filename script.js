// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add to cart
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
        const product = e.target.closest('.product');
        const id = product.dataset.id;
        const name = product.querySelector('h3').textContent;
        const price = parseFloat(product.querySelector('p').textContent.replace('KES ', ''));

        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Item added to cart!');
    }
});

// Category filtering
function filterProducts(category) {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Category buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('category-btn')) {
        const category = e.target.dataset.category;
        filterProducts(category);
    }
});

// Display cart items
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    const total = document.getElementById('total');
    if (!cartItems || !total) return;

    cartItems.innerHTML = '';
    let totalPrice = 0;

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span>${item.name} - KES ${item.price} x ${item.quantity}</span>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
        `;
        cartItems.appendChild(itemDiv);
        totalPrice += item.price * item.quantity;
    });

    total.textContent = totalPrice.toFixed(2);
}

// Remove from cart
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('remove-btn')) {
        const id = e.target.dataset.id;
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }
});

// Registration
const registrationForm = document.getElementById('registration-form');
if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            document.getElementById('message').textContent = 'User already exists!';
        } else {
            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));
            document.getElementById('message').textContent = 'Registration successful!';
            registrationForm.reset();
        }
    });
}

// Login
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(user => user.email === email && user.password === password);
        if (user) {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            document.getElementById('login-message').textContent = 'Login successful!';
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            document.getElementById('login-message').textContent = 'Invalid email or password!';
        }
    });
}

// Checkout
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
        window.location.href = 'checkout.html';
    });
}

// Display checkout items
function displayCheckout() {
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    if (!checkoutItems || !checkoutTotal) return;

    checkoutItems.innerHTML = '';
    let totalPrice = 0;

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            <span>${item.name} - KES ${item.price} x ${item.quantity}</span>
        `;
        checkoutItems.appendChild(itemDiv);
        totalPrice += item.price * item.quantity;
    });

    checkoutTotal.textContent = totalPrice.toFixed(2);
}

// Payment form
const paymentForm = document.getElementById('payment-form');
if (paymentForm) {
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (!loggedInUser) {
            alert('You must be logged in to make a payment.');
            window.location.href = 'login.html';
            return;
        }
        const phone = document.getElementById('phone').value;

        // Simulate M-PESA payment
        document.getElementById('payment-message').textContent = 'Payment processed successfully via M-PESA!';
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
}

// Dark mode toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        darkModeToggle.textContent = isDarkMode ? 'Light Mode' : 'Dark Mode';
    });

    // Load dark mode preference
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = 'Light Mode';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
    displayCheckout();
});
