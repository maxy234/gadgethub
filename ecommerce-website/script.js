// ========== PAYSTACK CONFIGURATION (v2) ==========
// 🔑 GET YOUR PAYSTACK API KEY FROM: https://dashboard.paystack.com/#/settings/developer
// 1. Log into your Paystack dashboard
// 2. Go to Settings → API Keys & Webhooks
// 3. Copy your TEST PUBLIC KEY (starts with pk_test_)
// 4. Paste it between the quotes below

const PAYSTACK_PUBLIC_KEY = "pk_test_ba91127bed9e90c45893d7c88ead187bfdfb657d";  // 👈 REPLACE THIS WITH YOUR ACTUAL KEY

// Example of what your key should look like:
// const PAYSTACK_PUBLIC_KEY = "pk_test_dc8e1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r";

// ========== PRODUCTS DATABASE (12 items) ==========
// 📷 TO ADD YOUR OWN IMAGES: Replace the imageUrl value with your actual image path
// 💰 CURRENCY: Ghana Cedis (GH₵)
const productsList = [
    { 
        id: "p1", 
        name: "Orion SmartWatch X", 
        price: 459,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/1200x/3c/13/43/3c13436b7e788750f0ee2dc588e08af3.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "watch" 
    },
    { 
        id: "p2", 
        name: "NovaBuds Pro", 
        price: 279,  // Price in GHS
        imageUrl: "https://i.pinimg.com/736x/62/e1/83/62e18322dcfc289ad1084a0a770b1762.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "audio" 
    },
    { 
        id: "p3", 
        name: "HyperCharge 20000mAh", 
        price: 189,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/736x/4c/e4/35/4ce43518536e0a60396cac86e9cee6e3.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "accessory" 
    },
    { 
        id: "p4", 
        name: "AeroGlide Drone Mini", 
        price: 1250,  // Price in GHS
        imageUrl: "https://i.pinimg.com/736x/6a/e1/c9/6ae1c9ca3a1722d39198b07bec65d876.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "drone" 
    },
    { 
        id: "p5", 
        name: "FlexFit Smart Band", 
        price: 149,  // Price in GHS
        imageUrl: "https://i.pinimg.com/736x/8a/1b/ac/8a1bac002e866edcc812efc94b7ee68b.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "watch" 
    },
    { 
        id: "p6", 
        name: "Rhythm Bluetooth Speaker", 
        price: 359,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/1200x/01/de/d0/01ded0312151aa9d808008c9212befdc.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "audio" 
    },
    { 
        id: "p7", 
        name: "MagStand Wireless Charger", 
        price: 125,  // Price in GHS
        imageUrl: "https://i.pinimg.com/736x/af/eb/d7/afebd75007432032e5d2929b135ae709.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "accessory" 
    },
    { 
        id: "p8", 
        name: "Gamer's Edge Headset", 
        price: 329,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/736x/83/3e/0a/833e0a4d01e98258a569d1f8d73512af.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "audio" 
    },
    { 
        id: "p9", 
        name: "Urban Backpack (Smart)", 
        price: 279,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/736x/b0/34/80/b0348099f0ff13cee0f5256ab7cac835.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "accessory" 
    },
    { 
        id: "p10", 
        name: "GlideCam Webcam 4K", 
        price: 589,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/736x/1b/e0/e4/1be0e4fa2833fc837b5bf48afd628460.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "tech" 
    },
    { 
        id: "p11", 
        name: "SolarKey Power Bank", 
        price: 229,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/736x/6a/19/5c/6a195c8a63396222f179534099b80b71.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "accessory" 
    },
    { 
        id: "p12", 
        name: "Vibro Smart Ring", 
        price: 199,  // Price in GHS
        imageUrl: "https://i1-c.pinimg.com/736x/71/11/a8/7111a8538a6f0b056607f5684beb069d.jpg",  // 👈 INSERT YOUR IMAGE URL HERE
        category: "wearable" 
    }
];

// ========== GLOBAL STATE ==========
let cart = [];  // each item: { id, name, price, quantity, imageUrl }
let user = { name: "", email: "", phone: "" };

// ========== DOM ELEMENTS ==========
const productsGrid = document.getElementById("productsGrid");
const cartModal = document.getElementById("cartModal");
const summaryModal = document.getElementById("summaryModal");
const cartBtn = document.getElementById("cartBtn");
const cartCountSpan = document.getElementById("cartCount");
const cartItemsList = document.getElementById("cartItemsList");
const cartTotalSpan = document.getElementById("cartTotal");
const closeModalBtn = document.getElementById("closeModalBtn");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const closeSummaryBtn = document.getElementById("closeSummaryBtn");
const okSummaryBtn = document.getElementById("okSummaryBtn");
const summaryMessage = document.getElementById("summaryMessage");
const orderSummaryList = document.getElementById("orderSummaryList");
const userNameSpan = document.getElementById("userNameSpan");

// Form elements
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");

// Currency configuration
const CURRENCY_SYMBOL = "GH₵";
const CURRENCY_CODE = "GHS";

// ========== HELPER FUNCTIONS ==========
function saveCartToLocal() {
    localStorage.setItem("gadgethub_cart", JSON.stringify(cart));
}

function loadCartFromLocal() {
    const saved = localStorage.getItem("gadgethub_cart");
    if (saved) {
        cart = JSON.parse(saved);
    } else {
        cart = [];
    }
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.innerText = totalItems;
    saveCartToLocal();
}

// ========== RENDER PRODUCTS (with image placeholders) ==========
function renderProducts() {
    productsGrid.innerHTML = "";
    
    productsList.forEach(product => {
        const inCart = cart.find(i => i.id === product.id);
        const buttonText = inCart ? "Remove from Cart" : "Add to Cart";
        const btnClass = inCart ? "add-to-cart-btn remove-mode" : "add-to-cart-btn";
        
        const productDiv = document.createElement("div");
        productDiv.classList.add("product-card");
        productDiv.dataset.id = product.id;
        
        // Image handling - shows placeholder if no image URL provided
        const imageHtml = product.imageUrl && product.imageUrl !== "" 
            ? `<img src="${product.imageUrl}" alt="${product.name}" class="product-image">`
            : `<div class="product-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem;">📷</div>`;
        
        productDiv.innerHTML = `
            ${imageHtml}
            <div class="product-title">${product.name}</div>
            <div class="product-price">${CURRENCY_SYMBOL}${product.price.toLocaleString()}</div>
            <button class="${btnClass}" data-id="${product.id}">${buttonText}</button>
        `;
        
        productsGrid.appendChild(productDiv);
    });
    
    // Attach event listeners to all add to cart buttons
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            const product = productsList.find(p => p.id === id);
            if (!product) return;
            
            const existing = cart.find(item => item.id === id);
            if (existing) {
                // Remove from cart
                cart = cart.filter(item => item.id !== id);
            } else {
                // Add to cart
                cart.push({ 
                    id: product.id, 
                    name: product.name, 
                    price: product.price, 
                    quantity: 1,
                    imageUrl: product.imageUrl || ""
                });
            }
            updateCartBadge();
            renderProductButtonsState();
            renderCartModal();
        });
    });
}

function renderProductButtonsState() {
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
        const id = btn.dataset.id;
        const inCart = cart.find(i => i.id === id);
        if (inCart) {
            btn.innerText = "Remove from Cart";
            btn.classList.add("remove-mode");
        } else {
            btn.innerText = "Add to Cart";
            btn.classList.remove("remove-mode");
        }
    });
}

// ========== RENDER CART MODAL (with images) ==========
function renderCartModal() {
    if (!cartItemsList) return;
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p class="empty-cart-msg">🛒 Your cart is empty. Add some gadgets!</p>`;
        cartTotalSpan.innerText = `${CURRENCY_SYMBOL}0.00`;
        return;
    }
    
    let total = 0;
    let html = "";
    
    cart.forEach((item) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        // Image handling for cart items
        const cartImageHtml = item.imageUrl && item.imageUrl !== ""
            ? `<img src="${item.imageUrl}" alt="${item.name}" class="cart-item-image">`
            : `<div class="cart-item-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem;">📷</div>`;
        
        html += `
            <div class="cart-item" data-cart-id="${item.id}">
                ${cartImageHtml}
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${CURRENCY_SYMBOL}${item.price.toLocaleString()} each</div>
                </div>
                <div class="quantity-controls">
                    <button class="qty-decr" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-incr" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item-btn" data-id="${item.id}">🗑 Remove</button>
                <div class="cart-item-total">${CURRENCY_SYMBOL}${itemTotal.toLocaleString()}</div>
            </div>
        `;
    });
    
    cartItemsList.innerHTML = html;
    cartTotalSpan.innerText = `${CURRENCY_SYMBOL}${total.toLocaleString()}`;
    
    // Attach dynamic events for quantity controls
    document.querySelectorAll(".qty-incr").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = btn.dataset.id;
            const cartItem = cart.find(i => i.id === id);
            if (cartItem) {
                cartItem.quantity += 1;
                updateCartBadge();
                renderCartModal();
                renderProductButtonsState();
            }
        });
    });
    
    document.querySelectorAll(".qty-decr").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = btn.dataset.id;
            const cartItem = cart.find(i => i.id === id);
            if (cartItem && cartItem.quantity > 1) {
                cartItem.quantity -= 1;
                updateCartBadge();
                renderCartModal();
                renderProductButtonsState();
            } else if (cartItem && cartItem.quantity === 1) {
                cart = cart.filter(i => i.id !== id);
                updateCartBadge();
                renderCartModal();
                renderProductButtonsState();
            }
        });
    });
    
    document.querySelectorAll(".remove-item-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = btn.dataset.id;
            cart = cart.filter(i => i.id !== id);
            updateCartBadge();
            renderCartModal();
            renderProductButtonsState();
        });
    });
}

// ========== FORM VALIDATION ==========
function validateField(field) {
    const val = field.value.trim();
    
    if (field.id === "fullName") {
        if (!val) {
            nameError.innerText = "Full name is required";
            return false;
        }
        nameError.innerText = "";
        return true;
    }
    
    if (field.id === "email") {
        const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        if (!val) {
            emailError.innerText = "Email is required";
            return false;
        }
        if (!emailRegex.test(val)) {
            emailError.innerText = "Please enter a valid email address";
            return false;
        }
        emailError.innerText = "";
        return true;
    }
    
    if (field.id === "phone") {
        // Ghana phone numbers: typically 10 digits starting with 0
        const phoneRegex = /^[0-9]{10,12}$/;
        if (!val) {
            phoneError.innerText = "Phone number is required";
            return false;
        }
        if (!phoneRegex.test(val)) {
            phoneError.innerText = "Please enter a valid phone number (10-12 digits)";
            return false;
        }
        phoneError.innerText = "";
        return true;
    }
    
    return true;
}

function validateAllFields() {
    const isNameValid = validateField(fullNameInput);
    const isEmailValid = validateField(emailInput);
    const isPhoneValid = validateField(phoneInput);
    return isNameValid && isEmailValid && isPhoneValid;
}

// Attach blur event listeners
fullNameInput.addEventListener("blur", () => validateField(fullNameInput));
emailInput.addEventListener("blur", () => validateField(emailInput));
phoneInput.addEventListener("blur", () => validateField(phoneInput));

// ========== PAYSTACK CHECKOUT (v2) ==========
async function initiatePaystack() {
    // Check if Paystack public key is configured
    if (PAYSTACK_PUBLIC_KEY === "pk_test_YourTestPublicKeyHere" || !PAYSTACK_PUBLIC_KEY.startsWith("pk_test_")) {
        alert("⚠️ Paystack is not configured yet!\n\nPlease add your Paystack Test Public Key in the script.js file.\n\nGet it from: https://dashboard.paystack.com/#/settings/developer");
        console.error("Paystack public key missing or invalid. Please update PAYSTACK_PUBLIC_KEY in script.js");
        return false;
    }
    
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items before checkout.");
        return false;
    }
    
    if (!validateAllFields()) {
        alert("Please fill in all delivery details correctly.");
        return false;
    }
    
    // Store user data
    user.name = fullNameInput.value.trim();
    user.email = emailInput.value.trim();
    user.phone = phoneInput.value.trim();
    
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Paystack accepts amount in pesewas (GHS currency subunit, 1 GHS = 100 pesewas)
    const totalAmountPesewas = totalAmount * 100;
    
    if (totalAmountPesewas <= 0) {
        alert("Cart total is invalid.");
        return false;
    }
    
    console.log("Processing payment with Paystack v2:", {
        amount: totalAmount,
        currency: CURRENCY_CODE,
        email: user.email,
        key: PAYSTACK_PUBLIC_KEY.substring(0, 10) + "..."
    });
    
    try {
        // Paystack v2 inline implementation
        const paystack = new PaystackPop();
        
        paystack.newTransaction({
            key: PAYSTACK_PUBLIC_KEY,
            email: user.email,
            amount: totalAmountPesewas,
            currency: CURRENCY_CODE,
            ref: "GHTX" + Math.floor(Math.random() * 1000000000) + Date.now(),
            metadata: {
                custom_fields: [
                    {
                        display_name: "Customer Name",
                        variable_name: "customer_name",
                        value: user.name
                    },
                    {
                        display_name: "Phone Number",
                        variable_name: "customer_phone",
                        value: user.phone
                    }
                ]
            },
            onSuccess: (transaction) => {
                // Payment successful
                console.log("Payment successful:", transaction);
                showSummaryModal();
            },
            onCancel: () => {
                console.log("Payment window closed");
                alert("Transaction cancelled.");
            }
        });
    } catch (error) {
        console.error("Paystack error:", error);
        alert("Error initializing payment. Please check your Paystack configuration.");
        return false;
    }
    
    return true;
}

// ========== SUMMARY MODAL ==========
function showSummaryModal() {
    if (cart.length === 0) return;
    
    const userName = user.name || "Valued Customer";
    userNameSpan.innerText = userName;
    
    let summaryHtml = `<ul>`;
    cart.forEach(item => {
        summaryHtml += `<li>📦 ${item.name} &nbsp; x ${item.quantity} &nbsp; = ${CURRENCY_SYMBOL}${(item.price * item.quantity).toLocaleString()}</li>`;
    });
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    summaryHtml += `</ul><p style="margin-top: 16px; font-weight: bold; font-size: 1.2rem;">Total: ${CURRENCY_SYMBOL}${totalAmount.toLocaleString()}</p>`;
    
    orderSummaryList.innerHTML = summaryHtml;
    summaryModal.style.display = "flex";
}

function resetAfterPurchase() {
    cart = [];
    user = { name: "", email: "", phone: "" };
    fullNameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
    nameError.innerText = "";
    emailError.innerText = "";
    phoneError.innerText = "";
    updateCartBadge();
    renderProductButtonsState();
    renderCartModal();
    saveCartToLocal();
}

function closeSummaryModalAndReload() {
    summaryModal.style.display = "none";
    resetAfterPurchase();
    location.reload();
}

// ========== MODAL CONTROLS ==========
function openCartModal() {
    renderCartModal();
    cartModal.style.display = "flex";
}

function closeCartModal() {
    cartModal.style.display = "none";
}

// ========== EVENT LISTENERS ==========
cartBtn.addEventListener("click", openCartModal);
closeModalBtn.addEventListener("click", closeCartModal);
continueShoppingBtn.addEventListener("click", closeCartModal);

// Close modal when clicking outside
window.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCartModal();
    if (e.target === summaryModal) closeSummaryModalAndReload();
});

checkoutBtn.addEventListener("click", () => {
    if (initiatePaystack()) {
        closeCartModal();
    }
});

closeSummaryBtn.addEventListener("click", closeSummaryModalAndReload);
okSummaryBtn.addEventListener("click", closeSummaryModalAndReload);

// Shop now button scroll
const shopNowBtn = document.getElementById("shopNowBtn");
if (shopNowBtn) {
    shopNowBtn.addEventListener("click", () => {
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
}

// ========== INITIALIZE ==========
loadCartFromLocal();
renderProducts();
updateCartBadge();
renderCartModal();

// Display warning if Paystack key is not configured
if (PAYSTACK_PUBLIC_KEY === "pk_test_YourTestPublicKeyHere") {
    console.warn("⚠️ Paystack public key not configured! Please add your Paystack Test Public Key to script.js");
    setTimeout(() => {
        console.log("To configure Paystack: Edit script.js and replace PAYSTACK_PUBLIC_KEY with your actual test key from dashboard.paystack.com");
    }, 1000);
}