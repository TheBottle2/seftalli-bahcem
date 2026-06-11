// ==================== APP STATE ====================
let cart = [];
let orders = [];
let wishlist = [];
let reviews = [];
let currentCategory = 'all';
let searchQuery = '';
let activeCoupon = null;
let pageHistory = ['home']; // Ziyaret edilen sayfaların sırası (ilk eleman her zaman 'home')

const CART_KEY = 'seftalibahcem_cart';
const ORDERS_KEY = 'seftalibahcem_orders';
const WISHLIST_KEY = 'seftalibahcem_wishlist';
const REVIEWS_KEY = 'seftalibahcem_reviews';
const PAYMENT_INFO_KEY = 'seftalibahcem_payment_info';
const PLACEHOLDER_IMG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMzAwIDIwMCI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiNGRkU0RDYiIHJ4PSIxMCIvPjx0ZXh0IHg9IjE1MCIgeT0iMTEwIiBmb250LXNpemU9IjYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDQ3NDVDIj7wn5eRPC90ZXh0Pjwvc3ZnPg==";

// ==================== LOCAL STORAGE HELPERS ====================
function loadCart() { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadge(); renderCart(); }
function loadOrders() { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); }
function saveOrders() { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }
function loadWishlist() { wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]'); }
function saveWishlist() { localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist)); }
function loadReviews() { reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]'); }
function saveReviews() { localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews)); }

function loadPaymentInfo() {
    const data = localStorage.getItem(PAYMENT_INFO_KEY);
    return data ? JSON.parse(data) : null;
}
function savePaymentInfo(info) {
    localStorage.setItem(PAYMENT_INFO_KEY, JSON.stringify(info));
}

// ==================== INIT ====================
function init() {
    // Başlangıçta tüm modal'ları kesinlikle gizle
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    
    loadCurrentUser();
    loadCart();
    loadOrders();
    loadWishlist();
    loadReviews();
    if (!localStorage.getItem(USERS_KEY)) localStorage.setItem(USERS_KEY, JSON.stringify([]));
    if (!localStorage.getItem(ORDERS_KEY)) localStorage.setItem(ORDERS_KEY, JSON.stringify([]));
    applyStoredTheme();
    renderAll();
    updateUserUI();
    updateBackButton(); // Başlangıçta geri butonunu güncelle
}
function applyStoredTheme() {
    const saved = localStorage.getItem('theme');
    const toggle = document.getElementById('darkModeToggle');
    if (saved === 'dark') {
        document.body.classList.add('dark-mode');
        toggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        toggle.textContent = '🌙';
    }
}

// ==================== RENDER FUNCTIONS ====================
function renderAll() {
    renderProducts('allProducts');
    renderFeatured();
    renderPeachTypes();
    renderWishlistPage();
    renderCart();
    updateCartBadge();
}
function getFilteredProducts() {
    let filtered = [...allProducts];
    if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
    if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q) || p.desc.toLowerCase().includes(q) || (p.subcategory && p.subcategory.includes(q)));
    }
    return filtered;
}
function renderProducts(targetId) {
    const container = document.getElementById(targetId);
    if (!container) return;
    const products = getFilteredProducts();
    if (products.length === 0) {
        container.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary)"><span style="font-size:4rem">🍑</span><p>Aradığınız ürün bulunamadı.</p></div>';
        return;
    }
    container.innerHTML = products.map(p => createProductCard(p)).join('');
}
function renderFeatured() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    const featured = allProducts.filter(p => p.badge === 'Çok Satan' || p.badge === 'Özel').slice(0, 6);
    container.innerHTML = featured.map(p => createProductCard(p)).join('');
}
function renderPeachTypes() {
    const container = document.getElementById('peachTypes');
    if (!container) return;
    container.innerHTML = peachTypeInfo.map(pt => {
        const imgSrc = pt.img || PLACEHOLDER_IMG;
        return `
        <div class="product-card" style="cursor:default;border-color:var(--border)">
          <div class="product-img" style="height:150px"><img src="${imgSrc}" alt="${pt.name}" style="object-fit:contain; background:#FFF0E8;"></div>
          <div class="product-info">
            <h3>${pt.name}</h3>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin:6px 0">${pt.desc}</p>
            <p style="font-size:0.75rem;color:var(--leaf-green);font-weight:500">💡 ${pt.detail}</p>
          </div>
        </div>`;
    }).join('');
}
function getAverageRating(productId) {
    const productReviews = reviews.filter(r => r.productId === productId);
    if (productReviews.length === 0) return 0;
    return Math.round(productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length);
}
function createProductCard(p) {
    const badgeHtml = p.badge ? `<span class="product-badge">${p.badge}</span>` : '';
    const oldPriceHtml = p.oldPrice ? `<span class="old-price">${p.oldPrice.toFixed(2)}₺</span>` : '';
    const imgSrc = p.img || PLACEHOLDER_IMG;
    const avg = getAverageRating(p.id);
    const starsHtml = '⭐'.repeat(avg) + (avg < 5 ? '☆'.repeat(5 - avg) : '');
    const isFav = wishlist.includes(p.id);
    return `
        <div class="product-card" onclick="viewProductDetail(${p.id})">
          <div class="product-img">
            <img src="${imgSrc}" alt="${p.name}">
            ${badgeHtml}
            <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id}, this)">${isFav ? '❤️' : '🤍'}</button>
          </div>
          <div class="product-info">
            <span class="category-tag">${getCategoryLabel(p.category)}</span>
            <h3>${p.name}</h3>
            <div class="stars">${starsHtml} (${reviews.filter(r=>r.productId===p.id).length})</div>
            <span class="price">${p.price.toFixed(2)}₺</span>${oldPriceHtml}
            <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(${p.id}, this)">🛒 Sepete Ekle</button>
          </div>
        </div>
    `;
}
function getCategoryLabel(cat) {
    const labels = {
        'taze-seftali':'🍑 Taze Şeftali', 'tatli':'🍰 Tatlı', 'cay':'🍵 Çay', 'hosaf':'🥣 Hoşaf & Komposto',
        'recel':'🍯 Reçel & Marmelat', 'icecek':'🥤 İçecek', 'dondurma':'🍦 Dondurma', 'kuru':'🍬 Kuru Şeftali', 'sos':'🍶 Sos & Aroma'
    };
    return labels[cat] || cat;
}

// ==================== PRODUCT DETAIL ====================
function viewProductDetail(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    navigateTo('product-detail');
    const container = document.getElementById('productDetailContent');
    const avg = getAverageRating(productId);
    const productReviews = reviews.filter(r => r.productId === productId);
    container.innerHTML = `
        <div class="product-detail">
            <img src="${product.img || PLACEHOLDER_IMG}" alt="${product.name}">
            <div class="detail-info">
                <h2>${product.name}</h2>
                <p>${product.desc}</p>
                <p class="price">${product.price.toFixed(2)}₺</p>
                <div class="stars">${'⭐'.repeat(avg)}${'☆'.repeat(5-avg)} (${productReviews.length} yorum)</div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">🛒 Sepete Ekle</button>
            </div>
        </div>
        <div class="review-section">
            <h3>📝 Yorumlar</h3>
            <div class="review-form">
                <select id="reviewRating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>
                <input type="text" id="reviewComment" placeholder="Yorumunuz...">
                <button class="btn btn-primary" onclick="submitReview(${product.id})">Gönder</button>
            </div>
            <div class="review-list">
                ${productReviews.length === 0 ? '<p>Henüz yorum yok.</p>' : productReviews.map(r => `<div class="review"><strong>${r.username}</strong> - ${'⭐'.repeat(r.rating)} <br>${r.comment}</div>`).join('')}
            </div>
        </div>
    `;
}
function submitReview(productId) {
    if (!window.currentUser) { showToast('Yorum için giriş yapın.'); return; }
    const rating = parseInt(document.getElementById('reviewRating').value);
    const comment = document.getElementById('reviewComment').value.trim();
    if (!comment) { showToast('Yorum boş olamaz.'); return; }
    reviews.push({ productId, userId: window.currentUser.email, username: window.currentUser.name, rating, comment, date: new Date().toISOString() });
    saveReviews();
    viewProductDetail(productId);
    renderAll();
    showToast('Yorum eklendi!');
}

// ==================== WISHLIST ====================
function toggleWishlist(productId, btn) {
    const index = wishlist.indexOf(productId);
    if (index > -1) { wishlist.splice(index,1); if(btn){btn.classList.remove('active');btn.textContent='🤍';} }
    else { wishlist.push(productId); if(btn){btn.classList.add('active');btn.textContent='❤️';} }
    saveWishlist();
    renderWishlistPage();
    renderProducts('allProducts');
    renderFeatured();
    showToast(index > -1 ? 'Favorilerden çıkarıldı' : 'Favorilere eklendi');
}
function renderWishlistPage() {
    const container = document.getElementById('wishlistProducts');
    const empty = document.getElementById('wishlistEmpty');
    if (!container) return;
    const products = allProducts.filter(p => wishlist.includes(p.id));
    if (products.length === 0) { container.innerHTML=''; empty.style.display='block'; }
    else { empty.style.display='none'; container.innerHTML = products.map(p => createProductCard(p)).join(''); }
}

// ==================== CART OPERATIONS ====================
function addToCart(productId, btnElement) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.productId === productId);
    if (existing) existing.quantity += 1;
    else cart.push({ productId, quantity: 1 });
    saveCart();
    showToast(`${product.emoji} ${product.name} sepete eklendi!`);
    if (btnElement) {
        btnElement.classList.add('added');
        btnElement.textContent = '✅ Eklendi!';
        setTimeout(() => { btnElement.classList.remove('added'); btnElement.textContent = '🛒 Sepete Ekle'; }, 1500);
    }
}
function removeFromCart(productId) { cart = cart.filter(item => item.productId !== productId); saveCart(); }
function updateCartQty(productId, delta) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) removeFromCart(productId);
    else saveCart();
}
function getCartTotal() {
    let total = cart.reduce((sum, item) => {
        const p = allProducts.find(p => p.id === item.productId);
        return sum + (p ? p.price * item.quantity : 0);
    }, 0);
    if (activeCoupon) {
        if (activeCoupon.type === 'percent') total *= (1 - activeCoupon.discount);
        else if (activeCoupon.type === 'fixed') total = Math.max(0, total - activeCoupon.discount);
    }
    return total;
}
function getCartCount() { return cart.reduce((sum, item) => sum + item.quantity, 0); }
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const count = getCartCount();
    badge.style.display = count > 0 ? 'flex' : 'none';
    badge.textContent = count;
}
function applyCoupon() {
    const code = document.getElementById('couponInput').value.trim();
    const coupons = getCoupons();
    const coupon = coupons.find(c => c.code === code);
    const msg = document.getElementById('couponMessage');
    if (!coupon) { msg.textContent = 'Geçersiz kupon'; msg.style.color='red'; activeCoupon = null; }
    else { activeCoupon = coupon; msg.textContent = `Kupon uygulandı: ${coupon.code}`; msg.style.color='var(--leaf-green)'; }
    saveCart();
    renderCart();
}
function renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart"><span class="icon">🛒</span>Sepetiniz boş</div>';
        totalEl.textContent = '0₺';
        return;
    }
    container.innerHTML = cart.map(item => {
        const product = allProducts.find(p => p.id === item.productId);
        if (!product) return '';
        const imgSrc = product.img || PLACEHOLDER_IMG;
        return `
            <div class="cart-item">
                <div class="cart-item-img"><img src="${imgSrc}" alt="${product.name}"></div>
                <div class="cart-item-info">
                    <h4>${product.name}</h4>
                    <span class="price">${(product.price * item.quantity).toFixed(2)}₺</span>
                </div>
                <div class="cart-qty">
                    <button onclick="updateCartQty(${item.productId}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQty(${item.productId}, 1)">+</button>
                </div>
                <button class="cart-remove" onclick="removeFromCart(${item.productId})">🗑️</button>
            </div>
        `;
    }).join('');
    totalEl.textContent = getCartTotal().toFixed(2) + '₺';
}
function toggleCart() { document.getElementById('cartSidebar').classList.toggle('open'); renderCart(); }

// ==================== PAYMENT ====================
function openPaymentModal() {
    if (cart.length === 0) { showToast('Sepetiniz boş!'); return; }
    if (!window.currentUser) { showToast('Ödeme için giriş yapın.'); openModal('loginModal'); return; }
    
    const savedInfo = loadPaymentInfo();
    if (savedInfo) {
        document.getElementById('cardNumber').value = savedInfo.cardNumber || '';
        document.getElementById('cardExpiry').value = savedInfo.cardExpiry || '';
        document.getElementById('cardCVV').value = savedInfo.cardCVV || '';
        document.getElementById('addressLine').value = savedInfo.addressLine || '';
        document.getElementById('city').value = savedInfo.city || '';
        document.getElementById('zipCode').value = savedInfo.zipCode || '';
        document.getElementById('savePaymentInfo').checked = true;
    } else {
        document.getElementById('cardNumber').value = '';
        document.getElementById('cardExpiry').value = '';
        document.getElementById('cardCVV').value = '';
        document.getElementById('addressLine').value = '';
        document.getElementById('city').value = '';
        document.getElementById('zipCode').value = '';
        document.getElementById('savePaymentInfo').checked = false;
    }
    
    document.getElementById('paymentModal').classList.add('active');
}
function processPayment() {
    const cardNumber = document.getElementById('cardNumber').value.trim();
    const cardExpiry = document.getElementById('cardExpiry').value.trim();
    const cardCVV = document.getElementById('cardCVV').value.trim();
    const addressLine = document.getElementById('addressLine').value.trim();
    const city = document.getElementById('city').value.trim();
    const zipCode = document.getElementById('zipCode').value.trim();
    
    if (!cardNumber || !cardExpiry || !cardCVV || !addressLine || !city || !zipCode) {
        showToast('Tüm alanları doldurun.');
        return;
    }
    if (cardNumber.replace(/\s/g, '').length !== 16) {
        showToast('Kart numarası 16 haneli olmalıdır.');
        return;
    }
    
    const saveInfo = document.getElementById('savePaymentInfo').checked;
    if (saveInfo) {
        const paymentInfo = { cardNumber, cardExpiry, cardCVV, addressLine, city, zipCode };
        savePaymentInfo(paymentInfo);
    } else {
        localStorage.removeItem(PAYMENT_INFO_KEY);
    }
    
    const order = {
        id: Date.now(),
        userId: window.currentUser.email,
        items: [...cart],
        total: getCartTotal(),
        date: new Date().toLocaleString('tr-TR'),
        status: 'Hazırlanıyor',
        coupon: activeCoupon ? activeCoupon.code : null,
        shippingAddress: { addressLine, city, zipCode }
    };
    orders.push(order);
    saveOrders();
    cart = [];
    activeCoupon = null;
    saveCart();
    closeModal('paymentModal');
    toggleCart();
    showToast('✅ Ödeme başarılı, siparişiniz oluşturuldu!');
    if (document.getElementById('page-orders').classList.contains('active')) renderOrders();
}

// ==================== AUTH ====================
function register() {
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    if (!name || !email || !password) { showToast('Tüm alanları doldurun.'); return; }
    if (password.length < 4) { showToast('Şifre en az 4 karakter olmalı.'); return; }
    const users = getUsers();
    if (users.find(u => u.email === email)) { showToast('Bu email zaten kayıtlı.'); return; }
    const newUser = { name, email, password, createdAt: new Date().toISOString() };
    users.push(newUser);
    saveUsers(users);
    window.currentUser = newUser;
    saveCurrentUser();
    closeModal('registerModal');
    updateUserUI();
    showToast(`Hoş geldin, ${name}! 🎉`);
    document.getElementById('regName').value = '';
    document.getElementById('regEmail').value = '';
    document.getElementById('regPassword').value = '';
}
function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    if (!email || !password) { showToast('Email ve şifre girin.'); return; }
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) { showToast('Email veya şifre hatalı.'); return; }
    window.currentUser = user;
    saveCurrentUser();
    closeModal('loginModal');
    updateUserUI();
    showToast(`Hoş geldin, ${user.name}! 🍑`);
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}
function logout() {
    window.currentUser = null;
    saveCurrentUser();
    updateUserUI();
    document.getElementById('userDropdown').classList.remove('show');
    showToast('Çıkış yapıldı.');
    navigateTo('home');
}
function updateUserUI() {
    const btnLogin = document.getElementById('btnLogin');
    const btnRegister = document.getElementById('btnRegister');
    const dropdown = document.getElementById('userDropdown');
    const userMenuContainer = document.getElementById('userMenuContainer');
    const adminLink = document.getElementById('adminPanelLink');

    if (window.currentUser) {
        btnLogin.style.display = 'none';
        btnRegister.style.display = 'none';
        let userBtn = document.getElementById('btnUserMenu');
        if (!userBtn) {
            userBtn = document.createElement('button');
            userBtn.id = 'btnUserMenu';
            userBtn.className = 'btn btn-outline';
            userBtn.onclick = (e) => { e.stopPropagation(); dropdown.classList.toggle('show'); };
            userMenuContainer.insertBefore(userBtn, dropdown);
        }
        userBtn.textContent = `👤 ${window.currentUser.name.split(' ')[0]}`;
        userBtn.style.display = 'flex';
        adminLink.style.display = (window.currentUser.email === 'admin@seftali.com') ? 'block' : 'none';
    } else {
        btnLogin.style.display = 'flex';
        btnRegister.style.display = 'flex';
        const userBtn = document.getElementById('btnUserMenu');
        if (userBtn) userBtn.style.display = 'none';
        dropdown.classList.remove('show');
        adminLink.style.display = 'none';
    }
}

// ==================== NAVIGATION & BACK BUTTON ====================
function navigateTo(page) {
    // Geçerli sayfayı history'e ekle (üst üste aynı sayfa eklenmesin)
    if (pageHistory[pageHistory.length - 1] !== page) {
        pageHistory.push(page);
    }
    
    // Tüm sayfa bölümlerini gizle, sadece hedefi göster
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    // Sayfa özel render'ları
    if (page === 'profile') renderProfile();
    if (page === 'orders') renderOrders();
    if (page === 'wishlist') renderWishlistPage();
    if (page === 'admin') renderAdmin();

    document.getElementById('userDropdown').classList.remove('show');
    window.scrollTo({ top: 200, behavior: 'smooth' });
    updateBackButton();
}

function goBack() {
    // Eğer sadece ana sayfa varsa veya history boşsa bir şey yapma
    if (pageHistory.length <= 1) {
        updateBackButton();
        return;
    }
    
    // Şu anki sayfayı history'den çıkar
    pageHistory.pop();
    // Bir önceki sayfayı al
    const previousPage = pageHistory[pageHistory.length - 1];
    
    // Sayfayı göster (navigateTo kullanmadan direkt geçiş yapalım ki history tekrar eklemesin)
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('page-' + previousPage);
    if (target) target.classList.add('active');
    
    if (previousPage === 'profile') renderProfile();
    if (previousPage === 'orders') renderOrders();
    if (previousPage === 'wishlist') renderWishlistPage();
    if (previousPage === 'admin') renderAdmin();
    
    window.scrollTo({ top: 200, behavior: 'smooth' });
    updateBackButton();
}

function updateBackButton() {
    const backBtn = document.getElementById('backButton');
    // Ana sayfadan başka bir yerdeysek göster
    backBtn.style.display = pageHistory.length > 1 ? 'flex' : 'none';
}

function renderProfile() {
    const container = document.getElementById('profileInfo');
    if (!container) return;
    if (!window.currentUser) { container.innerHTML = '<p style="margin-top:16px">Giriş yapın.</p>'; return; }
    container.innerHTML = `
        <div class="info-row"><span>👤 Ad Soyad</span><span>${window.currentUser.name}</span></div>
        <div class="info-row"><span>📧 Email</span><span>${window.currentUser.email}</span></div>
        <div class="info-row"><span>📅 Kayıt Tarihi</span><span>${new Date(window.currentUser.createdAt).toLocaleDateString('tr-TR')}</span></div>
        <div class="info-row"><span>📦 Sipariş Sayısı</span><span>${orders.filter(o=>o.userId===window.currentUser.email).length}</span></div>
    `;
}
function renderOrders() {
    const container = document.getElementById('ordersContent');
    if (!container) return;
    if (!window.currentUser) { container.innerHTML = '<p>Giriş yapın.</p>'; return; }
    const userOrders = orders.filter(o => o.userId === window.currentUser.email);
    if (userOrders.length === 0) { container.innerHTML = '<p>Henüz sipariş yok.</p>'; return; }
    const steps = ['Hazırlanıyor', 'Kargoya Verildi', 'Dağıtımda', 'Teslim Edildi', 'İptal'];
    container.innerHTML = userOrders.reverse().map(order => {
        const currentIdx = steps.indexOf(order.status);
        return `
            <div style="background:var(--card-bg); border-radius:var(--radius); padding:20px; margin-bottom:16px; box-shadow:var(--shadow);">
                <div style="display:flex; justify-content:space-between;"><strong>📦 #${order.id}</strong><span>${order.date}</span></div>
                <p>Toplam: ${order.total.toFixed(2)}₺</p>
                <div class="timeline">
                    ${steps.map((step, idx) => {
                        let cls = '';
                        if (idx < currentIdx) cls = 'completed';
                        else if (idx === currentIdx) cls = 'active';
                        return `<div class="timeline-step ${cls}"><div class="circle">${idx+1}</div>${step}</div>`;
                    }).join('')}
                </div>
            </div>`;
    }).join('');
}
function renderAdmin() {
    const container = document.getElementById('adminContent');
    if (!container) return;
    if (!window.currentUser || window.currentUser.email !== 'admin@seftali.com') {
        container.innerHTML = '<p>Yetkisiz erişim.</p>'; return;
    }
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((s,o) => s + o.total, 0);
    const totalUsers = getUsers().length;
    const productSales = allProducts.map(p => ({
        ...p,
        count: orders.reduce((c, o) => c + o.items.filter(i => i.productId === p.id).reduce((s,i)=>s+i.quantity,0), 0)
    })).sort((a,b) => b.count - a.count).slice(0,5);
    container.innerHTML = `
        <div class="admin-grid">
            <div class="stat-card"><h3>Toplam Sipariş</h3><p style="font-size:2rem">${totalOrders}</p></div>
            <div class="stat-card"><h3>Toplam Gelir</h3><p style="font-size:2rem">${totalRevenue.toFixed(2)}₺</p></div>
            <div class="stat-card"><h3>Kullanıcı</h3><p style="font-size:2rem">${totalUsers}</p></div>
        </div>
        <h3>📈 Popüler Ürünler</h3>
        <div class="chart-bar">
            ${productSales.map(p => `<div style="height:${p.count*10}px;" title="${p.name} (${p.count})"><span>${p.name.slice(0,8)}</span></div>`).join('')}
        </div>
    `;
}

// ==================== MODALS ====================
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
function switchModal(closeId, openId) { closeModal(closeId); openModal(openId); }

// ==================== FILTERING ====================
function filterByCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('#categoryNav .nav-cat').forEach(el => el.classList.remove('active'));
    const catIndex = { 'all':0, 'taze-seftali':1, 'tatli':2, 'cay':3, 'hosaf':4, 'recel':5, 'icecek':6, 'dondurma':7, 'kuru':8, 'sos':9 };
    const navItems = document.querySelectorAll('#categoryNav .nav-cat');
    const idx = catIndex[cat] !== undefined ? catIndex[cat] : 0;
    if (navItems[idx]) navItems[idx].classList.add('active');
    renderProducts('allProducts');
    document.getElementById('allProducts').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function filterProducts() {
    searchQuery = document.getElementById('searchInput').value;
    renderProducts('allProducts');
}

// ==================== DARK MODE ====================
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('darkModeToggle').textContent = isDark ? '☀️' : '🌙';
}

// ==================== TOAST ====================
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

// ==================== GLOBAL EVENTS ====================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('active');
    const dropdown = document.getElementById('userDropdown');
    const btnUserMenu = document.getElementById('btnUserMenu');
    if (dropdown && !dropdown.contains(e.target) && btnUserMenu && !btnUserMenu.contains(e.target)) {
        dropdown.classList.remove('show');
    }
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById('cartSidebar').classList.remove('open');
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
        document.getElementById('userDropdown').classList.remove('show');
    }
});

// ==================== START ====================
init();
renderCart();