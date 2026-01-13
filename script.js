// Fiji Fudges - Interactive Script
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => loadingScreen.remove(), 500);
        }
    }, 1000);

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero animations
    gsap.from("#fudge-svg", {duration: 3, scale: 0.3, opacity: 0, ease: "elastic.out(1, 0.5)", delay: 0.5});
    gsap.from("h1", {duration: 2, y: 100, opacity: 0, ease: "power3.out", delay: 1});
    gsap.from("p", {duration: 1.5, y: 50, opacity: 0, ease: "power2.out", delay: 1.5});
    gsap.from(".hero-buttons a", {duration: 1, y: 30, opacity: 0, stagger: 0.2, delay: 2, ease: "back.out(1.7)"});

    // Parallax effect
    gsap.to("#hero", {
        backgroundPosition: "50% 100%",
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // About section animations
    gsap.from("#about .grid > div:first-child", {
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%"
        }
    });

    gsap.from("#about .grid > div:last-child", {
        x: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%"
        }
    });

    // Menu section animations
    gsap.from("#menu h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#menu",
            start: "top 80%"
        }
    });

    // Enhanced Floating Fudge Particles
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let fudgeParticles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createFudgeParticle() {
        const emojis = ['🍫', '🍪', '🧁', '🍰', '🍬', '🍭', '🌺', '🍓', '🌰', '🥜', '🍵', '🍯'];
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 20 + 15,
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            opacity: Math.random() * 0.5 + 0.2
        };
    }

    function updateFudgeParticles() {
        fudgeParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;

            // Wrap around edges
            if (p.x < -p.size) p.x = canvas.width + p.size;
            if (p.x > canvas.width + p.size) p.x = -p.size;
            if (p.y < -p.size) p.y = canvas.height + p.size;
            if (p.y > canvas.height + p.size) p.y = -p.size;
        });
    }

    function drawFudgeParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        fudgeParticles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.font = `${p.size}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.emoji, 0, 0);
            ctx.restore();
        });
    }

    function animateFudgeParticles() {
        updateFudgeParticles();
        drawFudgeParticles();
        requestAnimationFrame(animateFudgeParticles);
    }

    resizeCanvas();
    for (let i = 0; i < 50; i++) {
        fudgeParticles.push(createFudgeParticle());
    }
    animateFudgeParticles();

    window.addEventListener('resize', resizeCanvas);

    // Product Data
    const products = [
      { id: 1, name: "Classic Milk Chocolate", price: 250, category: "classics", desc: "Smooth, creamy milk chocolate fudge - our signature classic", img: "🍫", stock: 50 },
      { id: 2, name: "Blak Dark Chocolate", price: 280, category: "classics", desc: "Intense dark chocolate with rich, bold flavor", img: "🍫", stock: 30 },
      { id: 3, name: "Matcha Green Tea", price: 320, category: "classics", desc: "Premium Japanese matcha with subtle earthy notes", img: "🍵", stock: 25 },
      { id: 4, name: "Walnut Crunch", price: 270, category: "custom", desc: "Custom walnut pieces in smooth chocolate base", img: "🌰", stock: 40 },
      { id: 5, name: "Almond Delight", price: 290, category: "custom", desc: "Premium almonds folded into creamy fudge", img: "🥜", stock: 35 },
      { id: 6, name: "Strawberry Seasonal", price: 310, category: "seasonal", desc: "Fresh strawberry puree - limited seasonal offering", img: "🍓", stock: 20 },
      { id: 7, name: "Double Chocolate", price: 265, category: "classics", desc: "Milk and dark chocolate swirled together", img: "🍫", stock: 45 },
      { id: 8, name: "Matcha Walnut", price: 300, category: "custom", desc: "Custom matcha with crunchy walnut pieces", img: "🌰", stock: 28 },
      { id: 9, name: "Strawberry Almond", price: 275, category: "seasonal", desc: "Seasonal strawberry with premium almonds", img: "🍓", stock: 22 },
      { id: 10, name: "Classic Vanilla", price: 240, category: "classics", desc: "Traditional vanilla fudge with pure essence", img: "🍨", stock: 60 },
      { id: 11, name: "Blak Almond", price: 295, category: "custom", desc: "Custom dark chocolate with almond crunch", img: "🍫", stock: 32 },
      { id: 12, name: "Matcha Strawberry", price: 285, category: "seasonal", desc: "Seasonal matcha with strawberry swirl", img: "🍵", stock: 18 }
    ];

    // Initialize menu
    function initMenu() {
      renderProducts(products, 'all');
      setupFilters();
      setupCart();
    }

    // Render products
    function renderProducts(productList, filter) {
      const grid = document.getElementById('product-grid');
      grid.innerHTML = productList.map(product => `
        <div class="product-card group bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 hover:bg-slate-900/80 border border-slate-800/50 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-4 hover:scale-[1.02] shadow-2xl hover:shadow-red-500/20 overflow-hidden relative">
          <!-- Product Image -->
          <div class="w-32 h-32 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-red-600/10 to-slate-700/50 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-500">
            <span>${product.img}</span>
          </div>
          
          <!-- Product Info -->
          <h3 class="text-2xl font-serif text-slate-100 mb-4 text-center group-hover:text-red-400 transition-colors">${product.name}</h3>
          <p class="text-slate-400 text-sm mb-6 text-center leading-relaxed">${product.desc}</p>
          
          <!-- Price & Add Button -->
          <div class="flex items-center justify-between mb-6">
            <span class="text-3xl font-bold text-slate-200">₹${product.price}</span>
            <span class="text-xs text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full">${product.stock} left</span>
          </div>
          
          <!-- Add to Cart -->
          <button class="add-to-cart w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-4 px-6 rounded-2xl font-semibold shadow-xl hover:shadow-red-500/25 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 uppercase tracking-wide flex items-center justify-center space-x-2 group/product"
                  data-id="${product.id}">
            <span>Add to Order</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 7.5A2 2 0 007.4 21h9.2a2 2 0 001.9-1.5L19 13m-7-8h6M9 3h6"></path></svg>
          </button>
          
          <!-- Hover Effects -->
          <div class="absolute inset-0 bg-gradient-to-t from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div class="absolute top-8 right-8 w-24 h-24 bg-red-600/20 rounded-full blur-xl -translate-x-12 -translate-y-12 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 opacity-0 group-hover:opacity-100"></div>
        </div>
      `).join('');
      
      // Re-attach event listeners
      attachProductListeners();
    }

    // Filter functionality
    function setupFilters() {
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('bg-red-600/40', 'border-red-600'));
          btn.classList.add('bg-red-600/40', 'border-red-600');
          
          const filter = btn.dataset.filter;
          const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
          renderProducts(filtered, filter);
        });
      });
    }

    // Cart functionality
    let cart = [];
    function setupCart() {
      document.getElementById('cart-badge').addEventListener('click', toggleCart);
      document.getElementById('close-cart').addEventListener('click', toggleCart);
      // Checkout button is now handled by initCheckout()
    }

    function attachProductListeners() {
      // Attach individual event listeners to each add-to-cart button
      const addToCartButtons = document.querySelectorAll('.add-to-cart');
      console.log('Found', addToCartButtons.length, 'add-to-cart buttons');
      
      addToCartButtons.forEach(btn => {
        // Clone and replace to remove all existing listeners
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          const id = parseInt(this.dataset.id);
          console.log('Add to cart clicked, product ID:', id);
          addToCart(id);
        });
      });
    }

    function addToCart(id) {
      console.log('addToCart called with id:', id);
      const product = products.find(p => p.id === id);
      console.log('Product found:', product);
      
      if (!product) {
        console.error('Product not found with id:', id);
        return;
      }
      
      const cartItem = cart.find(item => item.id === id);
      
      if (cartItem) {
        cartItem.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      
      console.log('Cart after adding:', cart);
      updateCartUI();
      showNotification(`${product.name} added to order!`);
    }

    function toggleCart() {
      const drawer = document.getElementById('cart-drawer');
      drawer.classList.toggle('hidden');
      if (!drawer.classList.contains('hidden')) renderCartItems();
    }

    function renderCartItems() {
      const container = document.getElementById('cart-items-drawer');
      if (cart.length === 0) {
        container.innerHTML = '<div class="text-center py-20 text-slate-400"><p class="text-2xl mb-8">Your cart is empty</p><a href="#menu" class="inline-block bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-2xl font-semibold">Browse Fudges</a></div>';
        return;
      }
      
      container.innerHTML = cart.map(item => `
        <div class="flex items-center space-x-4 p-6 bg-slate-900/50 rounded-2xl border border-slate-800/50 hover:border-red-600/50 transition-all">
          <div class="w-20 h-20 bg-gradient-to-br from-red-600/20 to-slate-700 rounded-xl flex items-center justify-center text-3xl">${item.img}</div>
          <div class="flex-1">
            <h4 class="text-xl font-serif text-slate-200">${item.name}</h4>
            <p class="text-slate-400 text-sm mb-2">${item.desc}</p>
            <div class="flex items-center space-x-4">
              <div class="quantity-controls flex items-center bg-slate-800/50 px-4 py-2 rounded-xl">
                <button class="qty-btn text-xl text-slate-400 hover:text-red-400" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="qty mx-4 font-bold text-slate-200">${item.quantity}</span>
                <button class="qty-btn text-xl text-slate-400 hover:text-red-400" onclick="updateQuantity(${item.id}, 1)">+</button>
              </div>
              <span class="text-2xl font-bold text-slate-200">₹${item.price * item.quantity}</span>
            </div>
          </div>
          <button class="text-red-400 hover:text-red-200 text-xl" onclick="removeFromCart(${item.id})">&times;</button>
        </div>
      `).join('');
    }

    function updateCartUI() {
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      document.getElementById('cart-count').textContent = count;
      document.getElementById('cart-total-items').textContent = `${count} items`;
      document.getElementById('cart-total-price').textContent = `₹${total}`;
      
      // Update order form
      document.getElementById('total').textContent = total;
      const cartItemsOrder = document.getElementById('cart-items');
      cartItemsOrder.innerHTML = '';
      cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'flex justify-between items-center mb-2';
        itemDiv.innerHTML = `
          <span>${item.name} x${item.quantity}</span>
          <span>₹${item.price * item.quantity}</span>
        `;
        cartItemsOrder.appendChild(itemDiv);
      });
      
      // Show/hide cart badge
      if (count > 0) {
        document.getElementById('cart-badge').classList.remove('opacity-0', 'translate-x-20');
        document.getElementById('cart-badge').classList.add('opacity-100', 'translate-x-0');
      } else {
        document.getElementById('cart-badge').classList.remove('opacity-100', 'translate-x-0');
        document.getElementById('cart-badge').classList.add('opacity-0', 'translate-x-20');
      }
    }

    // Make these functions globally accessible for inline onclick handlers
    window.updateQuantity = function(id, change) {
      const item = cart.find(item => item.id === id);
      if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
          cart = cart.filter(i => i.id !== id);
        }
        renderCartItems();
        updateCartUI();
      }
    }

    window.removeFromCart = function(id) {
      cart = cart.filter(item => item.id !== id);
      renderCartItems();
      updateCartUI();
    }

    function showNotification(message) {
      // Simple toast notification
      const toast = document.createElement('div');
      toast.className = 'fixed top-24 right-8 bg-red-600/95 backdrop-blur-sm text-white px-8 py-4 rounded-2xl shadow-2xl animate-slide-in z-40';
      toast.textContent = message;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 3000);
    }

    // Newsletter functionality
    function initNewsletter() {
      const form = document.getElementById('newsletter-form');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('newsletter-name').value.trim();
        const email = document.getElementById('newsletter-email').value.trim();
        
        // Simulate API call (replace with your EmailJS/Mailchimp endpoint)
        try {
          console.log('Newsletter signup:', { name, email });
          
          // Success confetti + animation
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#DC2626', '#FCA5A5', '#EF4444', '#B91C1C']
          });
          
          form.innerHTML = `
            <div class="text-center py-16">
              <div class="w-32 h-32 bg-gradient-to-r from-red-600 to-red-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl animate-bounce">
                <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 class="text-3xl font-serif text-slate-200 mb-4">Welcome to the Family!</h3>
              <p class="text-xl text-slate-400 mb-8">Get ready for exclusive Fijian fudge drops ✨</p>
              <button onclick="location.reload()" class="bg-red-600 hover:bg-red-700 text-white py-4 px-12 rounded-3xl font-semibold text-lg transition-all duration-300">Delightful!</button>
            </div>
          `;
        } catch (error) {
          console.error('Newsletter signup error:', error);
          alert('Oops! Something went wrong. Please try again.');
        }
      });
    }

    // Enhanced Checkout with Razorpay
    function initCheckout() {
      document.getElementById('checkout-btn').addEventListener('click', proceedToCheckout);
    }

    async function proceedToCheckout() {
      if (cart.length === 0) {
        alert('Please add some fudges to your order first!');
        toggleCart();
        return;
      }
      
      // Calculate order details
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const orderData = {
        items: cart.map(item => `${item.name} x${item.quantity}`),
        total: total,
        customNotes: ''
      };
      
      // Show checkout form
      document.getElementById('checkout-form-container').innerHTML = `
        <form id="final-checkout-form" class="space-y-8">
          <div>
            <h3 class="text-2xl font-serif text-slate-200 mb-6">Review Your Order</h3>
            <div class="space-y-4 mb-8">
              ${cart.map(item => `
                <div class="flex justify-between items-center p-4 bg-slate-800/50 rounded-2xl">
                  <span>${item.name} x${item.quantity}</span>
                  <span class="font-bold text-slate-200">₹${item.price * item.quantity}</span>
                </div>
              `).join('')}
              <div class="flex justify-between items-center p-4 bg-gradient-to-r from-red-600/20 to-transparent rounded-2xl border border-red-600/30">
                <span class="text-xl font-semibold">Total</span>
                <span class="text-2xl font-bold text-red-400">₹${total}</span>
              </div>
            </div>
          </div>
          
          <div>
            <label class="block text-slate-300 font-medium mb-3">Delivery Address</label>
            <textarea id="delivery-address" rows="4" placeholder="House No, Street, Area, Mumbai, Maharashtra (or nationwide)" class="w-full bg-slate-800/50 border border-slate-700/50 focus:border-red-600/50 text-slate-200 placeholder-slate-500 px-6 py-4 rounded-3xl backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-red-600/20 resize-vertical transition-all" required></textarea>
          </div>
          
          <div>
            <label class="block text-slate-300 font-medium mb-3">Custom Notes (Optional)</label>
            <textarea id="custom-notes" rows="3" placeholder="Special shape? Message on fudge? Dietary needs? Extra spicy?" class="w-full bg-slate-800/50 border border-slate-700/50 focus:border-red-600/50 text-slate-200 placeholder-slate-500 px-6 py-4 rounded-3xl backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-red-600/20 resize-vertical transition-all"></textarea>
          </div>
          
          <div class="flex space-x-4">
            <input type="text" id="customer-name" placeholder="Full Name" class="flex-1 bg-slate-800/50 border border-slate-700/50 focus:border-red-600/50 text-slate-200 placeholder-slate-500 px-6 py-4 rounded-3xl backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-red-600/20" required>
            <input type="tel" id="customer-phone" placeholder="Phone (for order updates)" class="flex-1 bg-slate-800/50 border border-slate-700/50 focus:border-red-600/50 text-slate-200 placeholder-slate-500 px-6 py-4 rounded-3xl backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-red-600/20" required>
          </div>
          
          <button type="submit" class="w-full bg-gradient-to-r from-red-600 via-red-500 to-red-400 hover:from-red-700 hover:via-red-600 hover:to-red-500 text-white py-6 px-8 rounded-3xl font-serif text-2xl font-semibold shadow-2xl hover:shadow-red-500/50 transform hover:-translate-y-2 active:translate-y-0 transition-all duration-500 uppercase tracking-wider flex items-center justify-center space-x-3 group">
            <span>Pay ₹${total} Securely</span>
            <svg class="w-7 h-7 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12"></path></svg>
          </button>
        </form>
      `;
      
      document.getElementById('final-checkout-form').addEventListener('submit', handlePayment);
      document.getElementById('cart-drawer').classList.add('hidden');
      document.querySelector('html').scrollTo({ top: document.getElementById('order').offsetTop - 100, behavior: 'smooth' });
    }

    async function handlePayment(e) {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('customer-name').value,
        phone: document.getElementById('customer-phone').value,
        address: document.getElementById('delivery-address').value,
        notes: document.getElementById('custom-notes').value,
        cart: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      };
      
      // Show loading
      const btn = e.target.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<span class="animate-spin">⚡</span> Processing...';
      btn.disabled = true;
      
      try {
        // Create Razorpay order (replace with your backend API)
        // const response = await fetch('/api/create-order', {
        //   method: 'POST',
        //   headers: {'Content-Type': 'application/json'},
        //   body: JSON.stringify(formData)
        // });
        // const { id } = await response.json();
        
        const options = {
          key: "rzp_live_S3VHZJtyAfTF1j", // Live Razorpay API key
          amount: formData.total * 100, // Amount in paise
          currency: "INR",
          name: "Fiji Fudges",
          description: "Handcrafted Fijian Fudges",
          image: "https://yourdomain.com/logo.png",
          handler: function (response) {
            alert('Payment successful! Your order #'+response.razorpay_order_id+' is confirmed. We\'ll prepare your Fijian fudges! 🌺');
            // Send confirmation to backend
            console.log('Payment success:', response);
            cart = []; // Clear cart
            updateCartUI();
            location.reload();
          },
          prefill: {
            name: formData.name,
            contact: formData.phone
          },
          theme: {
            color: "#DC2626"
          }
        };
        
        const rzp = new Razorpay(options);
        rzp.open();
        
      } catch (error) {
        console.error('Payment error:', error);
        alert('Payment failed. Please try again.');
      } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }
    }

    // Initialize menu
    initMenu();
    
    // Initialize newsletter
    initNewsletter();
    
    // Initialize checkout
    initCheckout();
});

// Service Worker registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
