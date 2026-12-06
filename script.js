<<<<<<< HEAD

        // Core Datastores
        const products = [
            { id: 1, name: "Margherita Pizza", category: "pizza", type: "Veg", price: 249, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
            { id: 2, name: "Pepperoni Pizza", category: "pizza", type: "Non-Veg", price: 399, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400" },
            { id: 3, name: "Classic Cheese Burger", category: "burgers", type: "Veg", price: 129, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
            { id: 4, name: "Crispy Chicken Burger", category: "burgers", type: "Non-Veg", price: 189, img: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=400" },
            { id: 5, name: "Hyderabadi Chicken Biryani", category: "biryani", type: "Non-Veg", price: 299, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400" },
            { id: 6, name: "Paneer Tikka Biryani", category: "biryani", type: "Veg", price: 259, img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400" },
            { id: 7, name: "French Fries Large", category: "snacks", type: "Veg", price: 99, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
            { id: 8, name: "Chocolate Brownie", category: "drinks", type: "Veg", price: 149, img: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400" }
        ];

        let cart = []; //cart is empty initially
        let wishlist = []; //cart is empty initially

        // Auth management
        function handleLogin(e) {
            e.preventDefault(); //is used to not to reload whole page
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;

            if (email === "admin@gmail.com" && pass === "admin@123") {
                document.getElementById('login-page').classList.add('hidden');
                document.getElementById('main-app').classList.remove('hidden');
                switchTab('home');
                renderProducts(products);
            } else {
                document.getElementById('login-error').classList.remove('hidden');
            }
        }

        function handleLogout() {
            document.getElementById('main-app').classList.add('hidden');
            document.getElementById('login-page').classList.remove('hidden');
            document.getElementById('login-form').reset();
            document.getElementById('login-error').classList.add('hidden');

        }

    const locationText = document.getElementById('location-text');
    const changeBtn = document.getElementById('change-location-btn');

    // Function to update and save location
    function setLocation(newLocation) {
        locationText.textContent = newLocation;
        localStorage.setItem('dummyLocation', newLocation);
    }

    // Load saved location or ask for a new one on first visit
    const savedLocation = localStorage.getItem('dummyLocation');
    if (savedLocation) {
        setLocation(savedLocation);
    } else {
        setLocation('Mumbai, India'); // Default fallback
    }

    // Handle button click to change location
    changeBtn.addEventListener('click', () => {
        const userLocation = prompt('Enter your delivery location:', locationText.textContent);
        if (userLocation && userLocation.trim() !== '') {
            setLocation(userLocation.trim());
        }
    });


        // Tab views navigation switching
        function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
            document.getElementById(`page-${tabId === 'menu' ? 'home' : tabId}`).classList.remove('hidden');
            
            if (tabId === 'cart') renderCart();
            if (tabId === 'wishlist') renderWishlist();
        }

        // Render functions
        function renderProducts(items) {
            const grid = document.getElementById('product-grid');
            grid.innerHTML = items.map(p => `
                <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col justify-between">
                    <img src="${p.img}" class="h-48 w-full object-cover" alt="${p.name}">
                    <div class="p-4 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-xs font-bold uppercase tracking-wide ${p.type === 'Veg' ? 'text-green-600' : 'text-red-600'}">${p.type}</span>
                                <button onclick="toggleWishlist(${p.id})" class="text-gray-400 hover:text-red-500">
                                    <svg class="h-6 w-6 ${wishlist.includes(p.id) ? 'fill-current text-red-500' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                                </button>
                            </div>
                            <h3 class="font-bold text-gray-900 text-lg mb-1">${p.name}</h3>
                            <p class="text-gray-900 font-bold mb-4">₹${p.price}</p>
                        </div>
                        <button onclick="addToCart(${p.id})" class="w-full bg-orange-600 text-white py-2 rounded-lg font-medium hover:bg-orange-700 transition">Add to Cart</button>
                    </div>
                </div>
            `).join('');
        }

        function filterCategory(cat) {
            if (cat === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === cat);
                renderProducts(filtered);
            }
        }

        // Cart Actions
        function addToCart(id) {
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                const product = products.find(p => p.id === id);
                cart.push({ ...product, quantity: 1 });
            }
            updateCounters();
        }

        function changeQuantity(id, amt) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity += amt;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== id);
                }
                renderCart();
                updateCounters();
            }
        }

        function renderCart() {
            const container = document.getElementById('cart-items');
            if (cart.length === 0) {
                container.innerHTML = `<p class="text-gray-500 py-4">Your shopping cart is currently empty.</p>`;
                document.getElementById('cart-total').innerText = `₹0`;
                return;
            }

            let total = 0;
            container.innerHTML = cart.map(item => {
                total += item.price * item.quantity;
                return `
                    <div class="flex items-center justify-between py-4">
                        <div class="flex items-center space-x-4">
                            <img src="${item.img}" class="w-16 h-16 object-cover rounded-lg">
                            <div>
                                <h4 class="font-bold text-gray-900">${item.name}</h4>
                                <p class="text-sm text-gray-500">${item.type} • ₹${item.price}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <button onclick="changeQuantity(${item.id}, -1)" class="bg-gray-100 p-1 rounded-md text-gray-600 hover:bg-gray-200">-</button>
                            <span class="font-bold text-sm w-4 text-center">${item.quantity}</span>
                            <button onclick="changeQuantity(${item.id}, 1)" class="bg-gray-100 p-1 rounded-md text-gray-600 hover:bg-gray-200">+</button>
                        </div>
                    </div>
                `;
            }).join('');
            document.getElementById('cart-total').innerText = `₹${total}`;
        }

        // Wishlist Actions
        function toggleWishlist(id) {
            if (wishlist.includes(id)) {
                wishlist = wishlist.filter(itemId => itemId !== id);
            } else {
                wishlist.push(id);
            }
            updateCounters();
            renderProducts(products); // Refresh current visual state instantly
        }

        function renderWishlist() {
            const grid = document.getElementById('wishlist-grid');
            if (wishlist.length === 0) {
                grid.innerHTML = `<p class="text-gray-500 col-span-full">Your wishlist is empty.</p>`;
                return;
            }
            const favItems = products.filter(p => wishlist.includes(p.id));
            grid.innerHTML = favItems.map(p => `
                <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 p-4 flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <img src="${p.img}" class="w-16 h-16 object-cover rounded-lg">
                        <div>
                            <h3 class="font-bold text-gray-900">${p.name}</h3>
                            <p class="text-sm text-gray-500">₹${p.price}</p>
                        </div>
                    </div>
                    <button onclick="toggleWishlist(${p.id}); renderWishlist();" class="text-red-500 font-semibold text-sm hover:underline">Remove</button>
                </div>
            `).join('');
        }

        function updateCounters() {
            document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.quantity, 0);
            document.getElementById('wishlist-count').innerText = wishlist.length;
        }

        // Checkout & Payment Modals
        function openPaymentModal() {
            if (cart.length === 0) return alert('Your cart is completely empty.');
            const total = document.getElementById('cart-total').innerText;
            document.getElementById('modal-total').innerText = total;
            document.getElementById('payment-modal').classList.remove('hidden');
        }

        function closePaymentModal() {
            document.getElementById('payment-modal').classList.add('hidden');
        }

        function processPayment(method) {
            alert(`Processing mock secure transaction via ${method}... Order placed successfully!`);
            cart = [];
            updateCounters();
            closePaymentModal();
            switchTab('home');
        }
=======

        // Core Datastores
        const products = [
            { id: 1, name: "Margherita Pizza", category: "pizza", type: "Veg", price: 249, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
            { id: 2, name: "Pepperoni Pizza", category: "pizza", type: "Non-Veg", price: 399, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400" },
            { id: 3, name: "Classic Cheese Burger", category: "burgers", type: "Veg", price: 129, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
            { id: 4, name: "Crispy Chicken Burger", category: "burgers", type: "Non-Veg", price: 189, img: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=400" },
            { id: 5, name: "Hyderabadi Chicken Biryani", category: "biryani", type: "Non-Veg", price: 299, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400" },
            { id: 6, name: "Paneer Tikka Biryani", category: "biryani", type: "Veg", price: 259, img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400" },
            { id: 7, name: "French Fries Large", category: "snacks", type: "Veg", price: 99, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
            { id: 8, name: "Chocolate Brownie", category: "drinks", type: "Veg", price: 149, img: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400" }
        ];

        let cart = []; //cart is empty initially
        let wishlist = []; //cart is empty initially

        // Auth management
        function handleLogin(e) {
            e.preventDefault(); //is used to not to reload whole page
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;

            if (email === "admin@gmail.com" && pass === "admin@123") {
                document.getElementById('login-page').classList.add('hidden');
                document.getElementById('main-app').classList.remove('hidden');
                switchTab('home');
                renderProducts(products);
            } else {
                document.getElementById('login-error').classList.remove('hidden');
            }
        }

        function handleLogout() {
            document.getElementById('main-app').classList.add('hidden');
            document.getElementById('login-page').classList.remove('hidden');
            document.getElementById('login-form').reset();
            document.getElementById('login-error').classList.add('hidden');

        }

    const locationText = document.getElementById('location-text');
    const changeBtn = document.getElementById('change-location-btn');

    // Function to update and save location
    function setLocation(newLocation) {
        locationText.textContent = newLocation;
        localStorage.setItem('dummyLocation', newLocation);
    }

    // Load saved location or ask for a new one on first visit
    const savedLocation = localStorage.getItem('dummyLocation');
    if (savedLocation) {
        setLocation(savedLocation);
    } else {
        setLocation('Mumbai, India'); // Default fallback
    }

    // Handle button click to change location
    changeBtn.addEventListener('click', () => {
        const userLocation = prompt('Enter your delivery location:', locationText.textContent);
        if (userLocation && userLocation.trim() !== '') {
            setLocation(userLocation.trim());
        }
    });


        // Tab views navigation switching
        function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
            document.getElementById(`page-${tabId === 'menu' ? 'home' : tabId}`).classList.remove('hidden');
            
            if (tabId === 'cart') renderCart();
            if (tabId === 'wishlist') renderWishlist();
        }

        // Render functions
        function renderProducts(items) {
            const grid = document.getElementById('product-grid');
            grid.innerHTML = items.map(p => `
                <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col justify-between">
                    <img src="${p.img}" class="h-48 w-full object-cover" alt="${p.name}">
                    <div class="p-4 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-xs font-bold uppercase tracking-wide ${p.type === 'Veg' ? 'text-green-600' : 'text-red-600'}">${p.type}</span>
                                <button onclick="toggleWishlist(${p.id})" class="text-gray-400 hover:text-red-500">
                                    <svg class="h-6 w-6 ${wishlist.includes(p.id) ? 'fill-current text-red-500' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                                </button>
                            </div>
                            <h3 class="font-bold text-gray-900 text-lg mb-1">${p.name}</h3>
                            <p class="text-gray-900 font-bold mb-4">₹${p.price}</p>
                        </div>
                        <button onclick="addToCart(${p.id})" class="w-full bg-orange-600 text-white py-2 rounded-lg font-medium hover:bg-orange-700 transition">Add to Cart</button>
                    </div>
                </div>
            `).join('');
        }

        function filterCategory(cat) {
            if (cat === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === cat);
                renderProducts(filtered);
            }
        }

        // Cart Actions
        function addToCart(id) {
            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                const product = products.find(p => p.id === id);
                cart.push({ ...product, quantity: 1 });
            }
            updateCounters();
        }

        function changeQuantity(id, amt) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity += amt;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== id);
                }
                renderCart();
                updateCounters();
            }
        }

        function renderCart() {
            const container = document.getElementById('cart-items');
            if (cart.length === 0) {
                container.innerHTML = `<p class="text-gray-500 py-4">Your shopping cart is currently empty.</p>`;
                document.getElementById('cart-total').innerText = `₹0`;
                return;
            }

            let total = 0;
            container.innerHTML = cart.map(item => {
                total += item.price * item.quantity;
                return `
                    <div class="flex items-center justify-between py-4">
                        <div class="flex items-center space-x-4">
                            <img src="${item.img}" class="w-16 h-16 object-cover rounded-lg">
                            <div>
                                <h4 class="font-bold text-gray-900">${item.name}</h4>
                                <p class="text-sm text-gray-500">${item.type} • ₹${item.price}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <button onclick="changeQuantity(${item.id}, -1)" class="bg-gray-100 p-1 rounded-md text-gray-600 hover:bg-gray-200">-</button>
                            <span class="font-bold text-sm w-4 text-center">${item.quantity}</span>
                            <button onclick="changeQuantity(${item.id}, 1)" class="bg-gray-100 p-1 rounded-md text-gray-600 hover:bg-gray-200">+</button>
                        </div>
                    </div>
                `;
            }).join('');
            document.getElementById('cart-total').innerText = `₹${total}`;
        }

        // Wishlist Actions
        function toggleWishlist(id) {
            if (wishlist.includes(id)) {
                wishlist = wishlist.filter(itemId => itemId !== id);
            } else {
                wishlist.push(id);
            }
            updateCounters();
            renderProducts(products); // Refresh current visual state instantly
        }

        function renderWishlist() {
            const grid = document.getElementById('wishlist-grid');
            if (wishlist.length === 0) {
                grid.innerHTML = `<p class="text-gray-500 col-span-full">Your wishlist is empty.</p>`;
                return;
            }
            const favItems = products.filter(p => wishlist.includes(p.id));
            grid.innerHTML = favItems.map(p => `
                <div class="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 p-4 flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <img src="${p.img}" class="w-16 h-16 object-cover rounded-lg">
                        <div>
                            <h3 class="font-bold text-gray-900">${p.name}</h3>
                            <p class="text-sm text-gray-500">₹${p.price}</p>
                        </div>
                    </div>
                    <button onclick="toggleWishlist(${p.id}); renderWishlist();" class="text-red-500 font-semibold text-sm hover:underline">Remove</button>
                </div>
            `).join('');
        }

        function updateCounters() {
            document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.quantity, 0);
            document.getElementById('wishlist-count').innerText = wishlist.length;
        }

        // Checkout & Payment Modals
        function openPaymentModal() {
            if (cart.length === 0) return alert('Your cart is completely empty.');
            const total = document.getElementById('cart-total').innerText;
            document.getElementById('modal-total').innerText = total;
            document.getElementById('payment-modal').classList.remove('hidden');
        }

        function closePaymentModal() {
            document.getElementById('payment-modal').classList.add('hidden');
        }

        function processPayment(method) {
            alert(`Processing mock secure transaction via ${method}... Order placed successfully!`);
            cart = [];
            updateCounters();
            closePaymentModal();
            switchTab('home');
        }
>>>>>>> 71751826e701f4ba830b9fc450ce98dc055c9ded
