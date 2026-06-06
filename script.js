// =============== SCROLL REVEAL ===============
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// =============== SHOPPING CART ===============
let cart = JSON.parse(localStorage.getItem('mipangoCart')) || [];

function updateCartCount() {
  const cartCount = document.querySelector('.cart-count');
  cartCount.textContent = cart.length;
}

function addToCart(id, name, price) {
  cart.push({ id, name, price, quantity: 1 });
  localStorage.setItem('mipangoCart', JSON.stringify(cart));
  updateCartCount();
  
  // Show feedback
  const btn = document.querySelector(`button[data-id="${id}"]`);
  const originalText = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.style.background = 'var(--leaf-green)';
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 1500);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('mipangoCart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const emptyCart = document.getElementById('empty-cart');
  const cartTotal = document.getElementById('cart-total');
  
  if (cart.length === 0) {
    cartItems.innerHTML = '';
    emptyCart.style.display = 'block';
    cartTotal.textContent = 'KES 0';
    return;
  }
  
  emptyCart.style.display = 'none';
  
  let total = 0;
  cartItems.innerHTML = cart.map((item, index) => {
    total += parseInt(item.price);
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <span class="cart-item-price">KES ${item.price}</span>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${index})">×</button>
      </div>
    `;
  }).join('');
  
  cartTotal.textContent = `KES ${total}`;
}

// =============== MODAL HANDLERS ===============
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cart-modal');
const ctaButton = document.getElementById('ctaButton');
const modalClose = document.querySelector('.modal-close');
const checkoutForm = document.getElementById('checkout-form');

function openCart() {
  renderCart();
  cartModal.classList.add('show');
}

function closeCart() {
  cartModal.classList.remove('show');
}

cartIcon.addEventListener('click', openCart);
ctaButton.addEventListener('click', (e) => {
  e.preventDefault();
  openCart();
});

modalClose.addEventListener('click', closeCart);

cartModal.addEventListener('click', (e) => {
  if (e.target === cartModal) closeCart();
});

// =============== PRODUCT BUTTONS ===============
document.querySelectorAll('.product-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const id = this.dataset.id;
    const name = this.dataset.name;
    const price = this.dataset.price;
    addToCart(id, name, price);
  });
});

// =============== CHECKOUT FORM VALIDATION ===============
checkoutForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const paymentMethod = document.getElementById('payment-method').value;
  
  // Validation
  if (!name || !email || !phone || !address || !paymentMethod) {
    alert('Please fill in all fields');
    return;
  }
  
  if (!validateEmail(email)) {
    alert('Please enter a valid email');
    return;
  }
  
  if (!validatePhone(phone)) {
    alert('Please enter a valid phone number');
    return;
  }
  
  // Get total
  const total = cart.reduce((sum, item) => sum + parseInt(item.price), 0);
  
  // Handle payment
  if (paymentMethod === 'mpesa') {
    handleMpesaPayment(name, phone, total);
  } else if (paymentMethod === 'stripe') {
    handleStripePayment(name, email, total);
  } else if (paymentMethod === 'cod') {
    handleCOD(name, email, phone, address, total);
  }
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  const re = /^[0-9]{10,}$/;
  return re.test(phone.replace(/\D/g, ''));
}

function handleMpesaPayment(name, phone, total) {
  console.log(`M-Pesa payment initiated for ${name}: KES ${total}`);
  alert(`✓ Order received!\n\nM-Pesa prompt sent to ${phone}\nAmount: KES ${total}\n\nYour order will be delivered soon!`);
  completeOrder();
}

function handleStripePayment(name, email, total) {
  console.log(`Stripe payment initiated for ${name}: KES ${total}`);
  alert(`✓ Order received!\n\nRedirecting to Stripe...\nAmount: KES ${total}\n\nPlease complete the payment.`);
  completeOrder();
}

function handleCOD(name, email, phone, address, total) {
  console.log(`COD order for ${name} at ${address}: KES ${total}`);
  alert(`✓ Order Confirmed!\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nTotal: KES ${total}\n\nYour order will arrive in 30-45 minutes. Pay on delivery.`);
  completeOrder();
}

function completeOrder() {
  // Clear cart
  cart = [];
  localStorage.removeItem('mipangoCart');
  updateCartCount();
  
  // Reset form
  checkoutForm.reset();
  
  // Close modal
  closeCart();
}

// =============== SMOOTH SCROLLING ===============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =============== INIT ===============
updateCartCount();