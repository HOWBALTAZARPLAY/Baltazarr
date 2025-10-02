document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount');
    const orderButtons = Array.from(document.querySelectorAll('.order'));
    const filters = Array.from(document.querySelectorAll('.filter'));
    const menuGrid = document.getElementById('menuGrid');
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    const contactForm = document.getElementById('contactForm');
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = expanded ? '' : 'flex';
    });
    const DARK_KEY = 'cafearoma-dark';
    if (localStorage.getItem(DARK_KEY) === '1') document.body.classList.add('dark');
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem(DARK_KEY, document.body.classList.contains('dark') ? '1' : '0');
    });
    let cart = [];
    function updateCartUI() {
      cartItemsEl.innerHTML = '';
      let total = 0;
      cart.forEach((it, idx) => {
        total += it.price * it.qty;
        const row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML = `
          <div><strong>${it.name}</strong> <small>×${it.qty}</small></div>
          <div>₱${it.price * it.qty}</div>
        `;
        cartItemsEl.appendChild(row);
      });
      cartTotalEl.textContent = total;
      cartCountEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
    }
  
    function addToCart(name, price) {
      const existing = cart.find(i => i.name === name);
      if (existing) existing.qty += 1;
      else cart.push({ name, price: Number(price), qty: 1 });
      updateCartUI();
    }
  
    orderButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);
        addToCart(name, price);
        openCart();
      });
    });
  
    cartBtn.addEventListener('click', () => openCart());
    function openCart() {
      cartModal.setAttribute('aria-hidden', 'false');
      updateCartUI();
    }
    if (closeCart) closeCart.addEventListener('click', () => cartModal.setAttribute('aria-hidden', 'true'));

    const checkout = document.getElementById('checkout');
    checkout && checkout.addEventListener('click', () => {
      if (cart.length === 0) return alert('Your cart is empty.');
      alert(`Thanks! Your order total is ₱${cart.reduce((s, i) => s + i.price * i.qty, 0)}. `);
      cart = [];
      updateCartUI();
      cartModal.setAttribute('aria-hidden', 'true');
    });
    filters.forEach(f => f.addEventListener('click', () => {
      filters.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      const filter = f.dataset.filter;
      Array.from(menuGrid.children).forEach(card => {
        const cat = card.dataset.category;
        if (filter === 'all' || filter === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    }));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
  
    revealEls.forEach(el => revealObserver.observe(el));
    contactForm && contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        alert('Please complete all fields.');
        return;
      }
      alert('Thanks! Message sent.');
      contactForm.reset();
    });
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
  