document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    if(preloader) {
        // Fallback or explicit delay to ensure it removes without hanging
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 800); 
    }

    // --- Scroll Animations Observer ---
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('show');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // --- Feature 6: Theme Toggle ---
    const themeBtn = document.getElementById('theme-btn');
    const moonSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    const sunSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;

    if(themeBtn) {
        if(localStorage.getItem('theme') === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            themeBtn.innerHTML = sunSvg;
        } else {
            themeBtn.innerHTML = moonSvg;
        }
        themeBtn.addEventListener('click', () => {
            if(document.documentElement.getAttribute('data-theme') === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                themeBtn.innerHTML = moonSvg;
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeBtn.innerHTML = sunSvg;
            }
        });
    }

    // --- FOMO Notifications Removed by user request ---

    // --- Toasts Setup ---
    function showToast(message, icon = '✅') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span class="toast-icon">${icon}</span> <span>${message}</span>`;
        container.appendChild(toast);

        // trigger reflow
        void toast.offsetWidth;
        toast.classList.add('toast-show');

        setTimeout(() => {
            toast.classList.remove('toast-show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // Custom Cursor
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 50);
    });

    const hoverElements = document.querySelectorAll('button, a, .product-card, input');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
            follower.style.borderColor = 'rgba(255, 255, 255, 1)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.transform = 'translate(-50%, -50%) scale(1)';
            follower.style.borderColor = 'rgba(255, 255, 255, 0.5)';
        });
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Admin Auth Modal Interception ---
    const adminLink = document.querySelector('.nav-actions a[href="admin.html"]');
    const authModal = document.getElementById('auth-modal');
    const closeAuthBtn = document.getElementById('close-auth-modal');
    const verifyAdminBtn = document.getElementById('verify-admin-btn');
    const adminPassInput = document.getElementById('admin-password-input');

    if (adminLink && authModal) {
        adminLink.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.classList.add('active');
            adminPassInput.value = '';
            adminPassInput.focus();
        });

        closeAuthBtn.addEventListener('click', () => {
            authModal.classList.remove('active');
        });

        verifyAdminBtn.addEventListener('click', () => {
            if (adminPassInput.value === "1962684120112026") {
                window.location.href = "admin.html";
            } else {
                showToast("عذراً، الرمز الذي أدخلته غير صحيح!", "❌");
                adminPassInput.value = '';
            }
        });

        adminPassInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') verifyAdminBtn.click();
        });
    }

    // --- LocalStorage Database Initialization ---
    // Pure data URI vector that will never break
    const baseShirtUrl = "data:image/svg+xml;utf8,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cpath fill='%23ffffff' stroke='%23e0e0e0' stroke-width='4' d='M380.1 63.6l-50.5-23c-7-3.2-15-4.8-23.2-4.8-21.7 0-42.3 8.3-50.4 12.3L256 50.3l-0.1 0-0.1-0.1c-8-4-28.7-12.3-50.4-12.3-8.2 0-16.2 1.6-23.2 4.8l-50.5 23c-14.7 6.7-25 19.8-27.9 35.5L88 188.7c-2 11.2 1.8 22.5 10 30.5 6.4 6.3 14.8 9.6 23.4 9.6 3.5 0 7.1-0.5 10.6-1.7l14.1-4.7V426c0 24.3 19.7 44 44 44h131.8c24.3 0 44-19.7 44-44V222.4l14.1 4.7c3.5 1.2 7 1.7 10.6 1.7 8.6 0 17-3.3 23.4-9.6 8.2-8 12-19.3 10-30.5l-15.8-87.5c-2.9-15.7-13.2-28.8-27.9-35.5z'/%3E%3C/svg%3E";

    if(!localStorage.getItem('madani_products')) {
        const initialProducts = [
            { id: 101, title: 'جاكيت شتوي رجالي', price: 6500, oldPrice: 9500, type: 'hoodies', img: baseShirtUrl, fRule: 'brightness(0.3)' },
            { id: 102, title: 'تيشيرت كلاسيكي أسود', price: 1800, oldPrice: null, type: 'tshirts', img: baseShirtUrl, fRule: 'brightness(0.2)' },
            { id: 103, title: 'هودي أزرق مبطن', price: 4200, oldPrice: 5500, type: 'hoodies', img: baseShirtUrl, fRule: 'sepia(1) hue-rotate(190deg) saturate(5) brightness(0.6)' },
            { id: 104, title: 'بنطال قطني رياضي', price: 2200, oldPrice: null, type: 'pants', img: baseShirtUrl, fRule: 'sepia(1) hue-rotate(320deg) saturate(5) brightness(0.5)' }
        ];
        localStorage.setItem('madani_products', JSON.stringify(initialProducts));
    }
    
    if(!localStorage.getItem('madani_orders')) {
        localStorage.setItem('madani_orders', JSON.stringify([]));
    }

    if(!localStorage.getItem('madani_hero')) {
        const initialHero = [
            {
                id: 1,
                title: "تيشيرت أسود كلاسيكي",
                desc: "أناقة لا مثيل لها وحضور قوي.",
                price: 2500,
                oldPrice: 3800,
                imgUrl: baseShirtUrl,
                bgColor: "#1a1a1a",
                textColor: "#ffffff",
                filterRule: "brightness(0.2)"
            },
            {
                id: 2,
                title: "تيشيرت أحمر عنابي",
                desc: "مناسب لكل يوم وكل مناسبة لتشعر بالراحة.",
                price: 2200,
                oldPrice: null,
                imgUrl: baseShirtUrl,
                bgColor: "#4a0f1b",
                textColor: "#ffffff",
                filterRule: "sepia(1) hue-rotate(320deg) saturate(5) brightness(0.5)"
            },
            {
                id: 3,
                title: "تيشيرت أزرق ملكي",
                desc: "ارتديه بكل ثقة في كل الأوقات.",
                price: 3500,
                oldPrice: 5000,
                imgUrl: baseShirtUrl,
                bgColor: "#09243b",
                textColor: "#ffffff",
                filterRule: "sepia(1) hue-rotate(190deg) saturate(5) brightness(0.6)"
            }
        ];
        localStorage.setItem('madani_hero', JSON.stringify(initialHero));
    }

    const collectionProducts = JSON.parse(localStorage.getItem('madani_products')) || [];
    const heroProducts = JSON.parse(localStorage.getItem('madani_hero')) || [];

    let currentHeroIndex = 0;
    let isAnimating = false;
    const domEls = {
        title: document.getElementById('product-title'),
        desc: document.getElementById('product-desc'),
        price: document.getElementById('product-price'),
        img: document.getElementById('product-img'),
        prevBtn: document.getElementById('slider-prev'),
        nextBtn: document.getElementById('slider-next')
    };

    function updateHero(direction = 'next', initial = false) {
        if(!domEls.img || isAnimating) return;
        const product = heroProducts[currentHeroIndex];
        
        if (!initial) {
            isAnimating = true;
            // 1. Animate Out Current Layer
            domEls.img.classList.remove('slide-in-right', 'slide-in-left');
            if(direction === 'next') {
                domEls.img.classList.add('slide-out-left');
            } else {
                domEls.img.classList.add('slide-out-right');
            }

            // Animate Texts Out
            const texts = [domEls.title, domEls.desc, domEls.price.parentElement];
            texts.forEach(txt => {
                txt.style.transition = 'opacity 0.4s, transform 0.4s';
                txt.style.opacity = '0';
                txt.style.transform = 'translateY(-20px)';
            });

            // Wait for slide out to finish (approx 400ms)
            setTimeout(() => {
                applyNewDataAndAnimateIn(product, direction);
            }, 400);
        } else {
            // Initial Load without delay
            applyNewDataAndAnimateIn(product, direction);
        }
    }

    function applyNewDataAndAnimateIn(product, direction) {
        // Reset classes
        domEls.img.classList.remove('slide-out-left', 'slide-out-right', 'slide-in-right', 'slide-in-left', 'spin-in');
        void domEls.img.offsetWidth;

        // Apply new data
        domEls.title.textContent = product.title;
        domEls.desc.textContent = product.desc;
        domEls.price.innerHTML = product.oldPrice 
            ? `<span style="font-size:1.2rem; color: #ff6b6b; text-decoration:line-through; margin-left:10px;">${product.oldPrice} د.ج</span>${product.price} د.ج` 
            : `${product.price} د.ج`;

        domEls.img.src = product.imgUrl;
        domEls.img.style.filter = (product.filterRule || '') + " drop-shadow(0 20px 30px rgba(0,0,0,0.5))";

        // Change Theme
        document.documentElement.style.setProperty('--bg-color', product.bgColor);
        document.documentElement.style.setProperty('--text-color', product.textColor);
        
        // Animate In
        if(direction === 'next') domEls.img.classList.add('slide-in-right');
        else domEls.img.classList.add('slide-in-left');

        // Restore and re-trigger texts
        const texts = [domEls.title, domEls.desc, domEls.price.parentElement];
        texts.forEach(txt => {
            txt.style.transition = 'none';
            txt.style.animation = 'none';
            void txt.offsetWidth;
            txt.style.animation = null; 
            txt.style.opacity = '1';
            txt.style.transform = 'translateY(0)';
        });

        isAnimating = false;
    }

    if(domEls.img) updateHero('next', true);

    if(domEls.nextBtn) domEls.nextBtn.addEventListener('click', () => {
        currentHeroIndex = (currentHeroIndex + 1) % heroProducts.length;
        updateHero('next');
    });

    if(domEls.prevBtn) domEls.prevBtn.addEventListener('click', () => {
        currentHeroIndex = (currentHeroIndex - 1 + heroProducts.length) % heroProducts.length;
        updateHero('prev');
    });

    // --- Side Drawer Cart ---
    const cartBtn = document.getElementById('cart-btn');
    const closeDrawerBtn = document.getElementById('close-drawer');
    const drawer = document.getElementById('side-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartContainer = document.getElementById('cart-items');
    const cartCountBadge = document.getElementById('cart-count');
    const cartTotalDisplay = document.getElementById('cart-total');

    let cart = JSON.parse(localStorage.getItem('madani_cart')) || [];
    let appliedPromoDiscount = 0; // percentage

    // --- Feature 2: Wishlist Logic ---
    const wishlistDrawer = document.getElementById('wishlist-drawer');
    const wishlistOverlay = document.getElementById('cart-overlay'); // reuse overlay
    const wishlistBtn = document.getElementById('wishlist-btn');
    const closeWishlistBtn = document.getElementById('close-wishlist');
    const wishlistItemsContainer = document.getElementById('wishlist-items');
    const wishlistCountBadge = document.getElementById('wishlist-count');
    
    let wishlist = JSON.parse(localStorage.getItem('madani_wishlist')) || [];

    function toggleWishlist() {
        if(wishlistDrawer) wishlistDrawer.classList.toggle('active');
        if(wishlistOverlay) wishlistOverlay.classList.toggle('active');
    }

    if(wishlistBtn) wishlistBtn.addEventListener('click', toggleWishlist);
    if(closeWishlistBtn) closeWishlistBtn.addEventListener('click', toggleWishlist);

    function updateWishlistUI() {
        if(!wishlistItemsContainer) return;
        wishlistItemsContainer.innerHTML = '';
        
        if (wishlist.length === 0) {
            wishlistItemsContainer.innerHTML = '<div class="empty-cart">المفضلة فارغة 💔</div>';
        } else {
            wishlist.forEach((item, index) => {
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <img src="${item.img}" alt="${item.title}" style="filter: ${item.fRule || ''}; background:transparent;">
                    <div class="cart-item-info flex-1">
                        <h4>${item.title}</h4>
                        <p>${item.price} د.ج</p>
                    </div>
                    <button class="remove-wishlist" data-index="${index}">🗑️</button>
                    <button class="wishlist-to-cart" data-index="${index}" style="margin-right:10px; border:none; background:none; cursor:pointer;" title="نقل للسلة">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    </button>
                `;
                wishlistItemsContainer.appendChild(div);
            });
        }

        if(wishlistCountBadge) wishlistCountBadge.textContent = wishlist.length;
        localStorage.setItem('madani_wishlist', JSON.stringify(wishlist));

        document.querySelectorAll('.remove-wishlist').forEach(btn => {
            btn.addEventListener('click', (e) => {
                wishlist.splice(e.target.getAttribute('data-index'), 1);
                updateWishlistUI();
                renderCollection(); // sync hearts
            });
        });

        document.querySelectorAll('.wishlist-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                const wItem = wishlist[idx];
                cart.push({...wItem});
                wishlist.splice(idx, 1);
                updateWishlistUI();
                updateCartUI();
                renderCollection();
                showToast("تم تحويل المنتج للسلة!", "🛒");
            });
        });
    }
    updateWishlistUI();

    function toggleCart() {
        if(drawer) drawer.classList.toggle('active');
        if(cartOverlay) cartOverlay.classList.toggle('active');
    }

    if(cartBtn) cartBtn.addEventListener('click', toggleCart);
    if(closeDrawerBtn) closeDrawerBtn.addEventListener('click', toggleCart);
    if(cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function updateCartUI() {
        if(!cartContainer) return;
        cartContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<div class="empty-cart">السلة فارغة حالياً</div>';
        } else {
            cart.forEach((item, index) => {
                total += parseInt(item.price);
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <img src="${item.img}" alt="${item.title}" style="filter: ${item.fRule || item.filterRule}; background:transparent;">
                    <div class="cart-item-info flex-1">
                        <h4>${item.title}</h4>
                        <p>${item.price} د.ج</p>
                    </div>
                    <button class="remove-item" data-index="${index}">🗑️</button>
                `;
                cartContainer.appendChild(div);
            });
        }

        if(cartCountBadge) cartCountBadge.textContent = cart.length;
        if(cartTotalDisplay) cartTotalDisplay.textContent = total + ' د.ج';
        
        localStorage.setItem('madani_cart', JSON.stringify(cart));

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    const addToCartHeroBtn = document.getElementById('add-to-cart-hero');
    if(addToCartHeroBtn) {
        addToCartHeroBtn.addEventListener('click', () => {
            const prod = heroProducts[currentHeroIndex];
            cart.push({
                title: prod.title,
                price: parseInt(prod.price),
                img: prod.imgUrl,
                filterRule: prod.filterRule
            });
            updateCartUI();
            toggleCart();
            showToast("تم إضافة المنتج بنجاح!", "🛍️");
        });
    }

    const gridContainer = document.getElementById('products-grid');

    function renderCollection(filter = 'all', searchQuery = '') {
        if(!gridContainer) return;
        gridContainer.innerHTML = '';
        
        collectionProducts.forEach(prod => {
            if (filter !== 'all' && prod.type !== filter) return;
            if (searchQuery && !prod.title.includes(searchQuery)) return;

            const card = document.createElement('div');
            card.className = 'product-card scroll-anim';
            scrollObserver.observe(card);
            
            const priceHtml = prod.oldPrice 
                ? `<span style="font-size:0.9rem; color: #ff6b6b; text-decoration:line-through; margin-left:5px;">${prod.oldPrice} د.ج</span><span class="price">${prod.price} د.ج</span>`
                : `<span class="price">${prod.price} د.ج</span>`;

            const isWished = wishlist.find(w => w.id === prod.id);
            const heartSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="${isWished ? '#ff4757' : 'none'}" stroke="${isWished ? '#ff4757' : 'currentColor'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;

            card.innerHTML = `
                <button class="wishlist-card-btn ${isWished ? 'favorited' : ''}" data-id="${prod.id}" title="أضف للمفضلة">
                    ${heartSvg}
                </button>
                <div class="qv-trigger" data-id="${prod.id}" style="cursor:pointer; margin-top:20px;">
                    <img src="${prod.img}" alt="${prod.title}" style="filter: ${prod.fRule || ''}">
                    <h3 style="transition: color 0.3s;" onmouseover="this.style.color='#666'" onmouseout="this.style.color='#1a1a1a'">${prod.title}</h3>
                </div>
                ${priceHtml}
                <div class="action-buttons">
                    <button class="add-to-cart-card" data-id="${prod.id}" style="width:100%; border-radius:30px;">أضف للسلة المباشرة</button>
                </div>
            `;
            gridContainer.appendChild(card);
        });

        document.querySelectorAll('.wishlist-card-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                const prod = collectionProducts.find(p => p.id === id);
                if(wishlist.find(w => w.id === id)) {
                    wishlist = wishlist.filter(w => w.id !== id);
                    e.currentTarget.classList.remove('favorited');
                    e.currentTarget.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
                    showToast("تم الإزالة من المفضلة", "");
                } else {
                    wishlist.push(prod);
                    e.currentTarget.classList.add('favorited');
                    e.currentTarget.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="#ff4757" stroke="#ff4757" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
                    showToast("تمت الإضافة للمفضلة", "");
                }
                updateWishlistUI();
            });
        });

        document.querySelectorAll('.add-to-cart-card').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                const prod = collectionProducts.find(p => p.id === id);
                cart.push({
                    title: prod.title,
                    price: prod.price,
                    img: prod.img,
                    fRule: prod.fRule
                });
                updateCartUI();
                toggleCart();
                showToast("تم الإضافة للسلة!", "🛒");
            });
        });

        // Quick View Logic
        const qvModal = document.getElementById('quick-view-modal');
        const qvTitle = document.getElementById('qv-title');
        const qvDesc = document.getElementById('qv-desc');
        const qvPrice = document.getElementById('qv-price');
        const qvImg = document.getElementById('qv-img');
        const qvAddBtn = document.getElementById('qv-add-btn');
        const qvGallery = document.getElementById('qv-gallery');
        let selectedQvProd = null;
        let selectedSize = 'M';
        let currentMultiplier = 1;

        function updateQvPrice() {
            if(!selectedQvProd) return;
            const finalPrice = Math.floor(selectedQvProd.price * currentMultiplier);
            const oldPrice = selectedQvProd.oldPrice ? Math.floor(selectedQvProd.oldPrice * currentMultiplier) : null;
            qvPrice.innerHTML = oldPrice ? `<del style="color:#ff6b6b;font-size:1rem;margin-left:5px;">${oldPrice}</del>${finalPrice} د.ج <span style="font-size:0.8rem;color:#888;">(حجم ${selectedSize})</span>` : `${finalPrice} د.ج <span style="font-size:0.8rem;color:#888;">(حجم ${selectedSize})</span>`;
        }

        if(qvModal) {
            document.querySelectorAll('.qv-trigger').forEach(trigger => {
                trigger.addEventListener('click', (e) => {
                    const id = parseInt(trigger.getAttribute('data-id'));
                    const prod = collectionProducts.find(p => p.id === id);
                    selectedQvProd = prod;
                    
                    qvTitle.textContent = prod.title;
                    qvDesc.textContent = prod.desc || "هذا المنتج مصمم بعناية فائقة ليوفر لك الراحة والأناقة في نفس الوقت. مصنوع من أجود الخامات.";
                    
                    qvImg.src = prod.img;
                    qvImg.style.filter = prod.fRule || '';

                    // Generate generic gallery variants (different hues) if it's the SVG shirt
                    qvGallery.innerHTML = '';
                    const thumbsCount = 3;
                    for (let i = 0; i < thumbsCount; i++) {
                        const thumb = document.createElement('img');
                        thumb.src = prod.img;
                        // For demonstration, rotate hue to get different variants
                        const hueRotation = prod.fRule && i > 0 ? `sepia(1) hue-rotate(${Math.floor(Math.random()*360)}deg) saturate(5) brightness(0.6)` : (prod.fRule || '');
                        thumb.style.filter = hueRotation;
                        thumb.style.width = '50px';
                        thumb.style.height = '50px';
                        thumb.style.cursor = 'pointer';
                        thumb.style.border = '2px solid transparent';
                        thumb.style.borderRadius = '5px';
                        if (i === 0) thumb.style.borderColor = '#1a1a1a';
                        
                        thumb.addEventListener('click', () => {
                            qvImg.style.filter = hueRotation;
                            // Reset borders
                            qvGallery.querySelectorAll('img').forEach(img => img.style.borderColor = 'transparent');
                            thumb.style.borderColor = '#1a1a1a';
                        });
                        qvGallery.appendChild(thumb);
                    }
                    
                    currentMultiplier = 1;
                    selectedSize = 'M';
                    document.querySelectorAll('.size-btn').forEach(b => {
                        b.classList.remove('active');
                        if(b.textContent === 'M') b.classList.add('active');
                    });
                    
                    // Feature 3: Image Magnifier Init
                    const glass = document.getElementById('qv-magnifier');
                    if (glass) {
                        qvImg.addEventListener('mousemove', function(e) {
                            glass.style.display = 'block';
                            let zoom = 2; // Zoom amount
                            glass.style.backgroundImage = `url('${qvImg.src}')`;
                            glass.style.backgroundSize = (qvImg.width * zoom) + "px " + (qvImg.height * zoom) + "px";
                            glass.style.filter = qvImg.style.filter; // Inherit color!

                            let bound = qvImg.getBoundingClientRect();
                            let x = e.clientX - bound.left;
                            let y = e.clientY - bound.top;

                            // Prevent glass positioning outside image
                            x = x - (glass.offsetWidth / 2);
                            y = y - (glass.offsetHeight / 2);

                            glass.style.left = (x + 20) + "px"; 
                            glass.style.top = (y + 20) + "px";

                            glass.style.backgroundPosition = "-" + ((e.clientX - bound.left) * zoom - glass.offsetWidth / 2) + "px -" + ((e.clientY - bound.top) * zoom - glass.offsetHeight / 2) + "px";
                        });
                        qvImg.addEventListener('mouseleave', () => { glass.style.display = 'none'; });
                    }

                    qvModal.classList.add('active');
                });
            });

            document.getElementById('close-qv-modal').addEventListener('click', () => qvModal.classList.remove('active'));
            qvModal.addEventListener('click', (e) => { if(e.target === qvModal) qvModal.classList.remove('active') });

            document.querySelectorAll('.size-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    selectedSize = e.target.textContent;
                    currentMultiplier = parseFloat(e.target.getAttribute('data-multiplier'));
                    updateQvPrice();
                });
            });

            qvAddBtn.addEventListener('click', () => {
                if(!selectedQvProd) return;
                cart.push({
                    title: `${selectedQvProd.title} (${selectedSize})`,
                    price: Math.floor(selectedQvProd.price * currentMultiplier),
                    oldPrice: selectedQvProd.oldPrice ? Math.floor(selectedQvProd.oldPrice * currentMultiplier) : null,
                    img: selectedQvProd.img,
                    fRule: qvImg.style.filter // Saves the specific variant they picked
                });
                updateCartUI();
                qvModal.classList.remove('active');
                toggleCart();
                showToast("تم الإضافة للسلة بالمقاس "+selectedSize, "🛒");
            });
        }
    }

    renderCollection();

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderCollection(e.target.getAttribute('data-filter'), document.getElementById('search-input')?.value);
        });
    });

    const searchInput = document.getElementById('search-input');
    const searchSuggestions = document.getElementById('search-suggestions');

    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchQ = e.target.value.trim();
            const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
            
            renderCollection(activeFilter, searchQ);

            if(searchQ.length > 0) {
                searchSuggestions.classList.add('active');
                searchSuggestions.innerHTML = '';
                
                const matches = collectionProducts.filter(p => p.title.includes(searchQ));
                
                if(matches.length === 0) {
                    searchSuggestions.innerHTML = '<div class="suggestion-item">لا توجد نتائج</div>';
                } else {
                    matches.slice(0, 3).forEach(match => {
                        const div = document.createElement('div');
                        div.className = 'suggestion-item';
                        div.innerHTML = `
                            <img src="${match.img}" style="filter: ${match.fRule}; width:30px; height:30px;">
                            <span>${match.title}</span>
                        `;
                        div.addEventListener('click', () => {
                            searchInput.value = match.title;
                            searchSuggestions.classList.remove('active');
                            renderCollection(activeFilter, match.title);
                            document.getElementById('collection').scrollIntoView({behavior: 'smooth'});
                        });
                    });
                }
            } else {
                searchSuggestions.classList.remove('active');
            }
        });

        document.addEventListener('click', (e) => {
            if(!e.target.closest('.search-box') && searchSuggestions) {
                searchSuggestions.classList.remove('active');
            }
        });
    }

    // --- Checkout Logic & Promo ---
    const checkoutBtn = document.querySelector('.checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout');
    const checkoutForm = document.getElementById('checkout-form');
    const promoInput = document.getElementById('promo-code-input');
    const applyPromoBtn = document.getElementById('apply-promo-btn');
    
    function toggleCheckout() {
        if(cart.length === 0) {
            showToast("السلة فارغة، أضف عناصر للتسوق", "⚠️");
            return;
        }
        if(drawer) drawer.classList.remove('active');
        if(cartOverlay) cartOverlay.classList.remove('active');
        
        appliedPromoDiscount = 0; // Reset
        if(promoInput) promoInput.value = '';
        renderCheckoutTotal();

        if(checkoutModal) checkoutModal.classList.toggle('active');
    }

    function renderCheckoutTotal() {
        const baseTotal = cart.reduce((acc, curr) => acc + parseInt(curr.price), 0);
        let finalTotal = baseTotal;
        if(appliedPromoDiscount > 0) {
            finalTotal = baseTotal - (baseTotal * (appliedPromoDiscount / 100));
            document.getElementById('final-total').innerHTML = `<del style="color:#ff6b6b;font-size:1rem;margin-left:5px;">${baseTotal}</del>${Math.floor(finalTotal)} د.ج <span style="background:var(--primary-color);color:#fff;padding:2px 5px;border-radius:5px;font-size:0.8rem;">-20% خصم</span>`;
        } else {
            document.getElementById('final-total').textContent = finalTotal + ' د.ج';
        }
    }

    if(applyPromoBtn) {
        applyPromoBtn.addEventListener('click', () => {
            const code = promoInput.value.trim().toUpperCase();
            if(code === 'MADANI20') {
                appliedPromoDiscount = 20;
                renderCheckoutTotal();
                showToast("مبروك! لقد حصلت على خصم 20%", "🎉");
            } else {
                showToast("كود خصم غير صالح أو منتهي", "❌");
            }
        });
    }

    if(checkoutBtn) checkoutBtn.addEventListener('click', toggleCheckout);
    if(closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', () => checkoutModal.classList.remove('active'));
    
    if(checkoutModal) {
        checkoutModal.addEventListener('click', (e) => {
            if(e.target === checkoutModal) checkoutModal.classList.remove('active');
        });
    }

    if(checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
            const btn = document.querySelector('.submit-order-btn');
            
            const fullName = e.target.elements[1].value; // First input after radio buttons
            
            btn.querySelector('.btn-text').textContent = 'جاري المعالجة...';
            
            setTimeout(() => {
                // Save Order to LocalStorage
                const orders = JSON.parse(localStorage.getItem('madani_orders')) || [];
                const baseTotal = cart.reduce((acc, curr) => acc + parseInt(curr.price), 0);
                const finalTotal = appliedPromoDiscount > 0 ? baseTotal - (baseTotal * (appliedPromoDiscount / 100)) : baseTotal;
                
                orders.unshift({
                    id: '#' + Math.floor(1000 + Math.random() * 9000),
                    client: fullName || "زبون جديد",
                    total: Math.floor(finalTotal) + " د.ج",
                    status: "قيد المعالجة"
                });
                localStorage.setItem('madani_orders', JSON.stringify(orders));

                showToast(`تم تأكيد طلبك بنجاح!`, "🛍️");
                cart = [];
                updateCartUI();
                checkoutModal.classList.remove('active');
                btn.querySelector('.btn-text').textContent = 'تأكيد الطلب الآن';
                checkoutForm.reset();
            }, 1000);
        });
    }

});
