document.addEventListener('DOMContentLoaded', () => {
    // Tab switching logic
    const tabs = document.querySelectorAll('.nav-menu li');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            tabContents.forEach(tc => tc.classList.remove('active'));

            const target = tab.getAttribute('data-tab');
            const content = document.getElementById(`tab-${target}`);
            if(content) {
                content.classList.add('active');
            }
        });
    });

    // Populate Orders from LocalStorage
    function renderOrders() {
        const ordersTable = document.querySelector('#tab-dashboard .data-table tbody');
        if(!ordersTable) return;
        ordersTable.innerHTML = '';
        
        const orders = JSON.parse(localStorage.getItem('madani_orders')) || [];
        
        if(orders.length === 0) {
            ordersTable.innerHTML = '<tr><td colspan="4" style="text-align:center;">لا توجد طلبات حالياً</td></tr>';
        } else {
            orders.forEach(o => {
                let statusClass = o.status === 'قيد المعالجة' ? 'pending' : 'completed';
                ordersTable.innerHTML += `
                    <tr>
                        <td>${o.id}</td>
                        <td>${o.client}</td>
                        <td>${o.total}</td>
                        <td>
                            <button class="status ${statusClass}" onclick="toggleStatus('${o.id}')">${o.status}</button>
                            <button style="background: none; border:none; cursor:pointer; font-size:1.2rem; margin-right:10px;" onclick="window.print()" title="طباعة الفاتورة">🖨️</button>
                        </td>
                    </tr>
                `;
            });
        }
        
        // Update dashboard stats
        const todaysSales = orders.reduce((acc, curr) => acc + parseInt(curr.total), 0);
        const statsVals = document.querySelectorAll('.stat-val');
        if (statsVals.length >= 2) {
            statsVals[0].textContent = todaysSales + ' د.ج';
            statsVals[1].textContent = orders.length; // Number of orders
        }
    }

    // Toggle Order Status globally inside window object so inline onclick works
    window.toggleStatus = function(orderId) {
        let orders = JSON.parse(localStorage.getItem('madani_orders')) || [];
        const index = orders.findIndex(o => o.id === orderId);
        if(index > -1) {
            orders[index].status = orders[index].status === 'قيد المعالجة' ? 'مكتمل' : 'قيد المعالجة';
            localStorage.setItem('madani_orders', JSON.stringify(orders));
            renderOrders();
        }
    }

    // Populate Products from LocalStorage
    function renderProducts() {
        const productsTable = document.querySelector('#tab-products .data-table tbody');
        if(!productsTable) return;
        productsTable.innerHTML = '';
        
        const products = JSON.parse(localStorage.getItem('madani_products')) || [];
        
        products.forEach(p => {
            productsTable.innerHTML += `
                <tr>
                    <td>
                        <div style="width:40px;height:40px;background:#f0f0f0;display:flex;align-items:center;justify-content:center;border-radius:5px">
                            <img src="${p.img}" alt="${p.title}" style="width:30px; height:30px; filter: ${p.fRule || ''}">
                        </div>
                    </td>
                    <td>${p.title}</td>
                    <td>${p.price} د.ج</td>
                    <td>${p.qty ? p.qty + ' قطعة' : 'متوفر'}</td>
                    <td>
                        <button class="edit-btn" onclick="editProduct(${p.id})">تعديل</button>
                        <button class="delete-btn" onclick="deleteProduct(${p.id})">حذف</button>
                    </td>
                </tr>
            `;
        });
    }

    window.deleteProduct = function(id) {
        if(confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
            let products = JSON.parse(localStorage.getItem('madani_products')) || [];
            products = products.filter(p => p.id !== id);
            localStorage.setItem('madani_products', JSON.stringify(products));
            renderProducts();
            alert("تم الحذف بنجاح!");
        }
    }

    window.editProduct = function(id) {
        let products = JSON.parse(localStorage.getItem('madani_products')) || [];
        let prod = products.find(p => p.id === id);
        if(prod) {
            let newPrice = prompt(`تعديل السعر لـ (${prod.title}):`, prod.price);
            if(newPrice && !isNaN(newPrice)) {
                prod.price = parseInt(newPrice);
                localStorage.setItem('madani_products', JSON.stringify(products));
                renderProducts();
            }
        }
    }

    // Add new product via Modal
    const addProductBtn = document.querySelector('.action-btn');
    const productModal = document.getElementById('add-product-modal');
    const closeProductModal = document.getElementById('close-product-modal');
    const addProductForm = document.getElementById('add-product-form');

    if(addProductBtn && productModal) {
        addProductBtn.addEventListener('click', () => {
            productModal.classList.add('active');
        });

        closeProductModal.addEventListener('click', () => {
            productModal.classList.remove('active');
        });

        productModal.addEventListener('click', (e) => {
            if(e.target === productModal) {
                productModal.classList.remove('active');
            }
        });

        // Toggle Hero Extas
        const placementSelect = document.getElementById('prod-placement');
        const heroExtras = document.getElementById('hero-extras');
        if(placementSelect && heroExtras) {
            placementSelect.addEventListener('change', (e) => {
                if(e.target.value === 'hero') {
                    heroExtras.style.display = 'block';
                } else {
                    heroExtras.style.display = 'none';
                }
            });
        }

        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const title = document.getElementById('prod-title').value;
            const price = parseInt(document.getElementById('prod-price').value);
            const qty = parseInt(document.getElementById('prod-qty').value);
            const img = document.getElementById('prod-img').value;
            const placement = document.getElementById('prod-placement').value;
            const oldPriceVal = document.getElementById('prod-old-price').value;
            const oldPrice = oldPriceVal ? parseInt(oldPriceVal) : null;

            if (placement === 'hero') {
                const desc = document.getElementById('prod-desc').value || title;
                const bgColor = document.getElementById('prod-bg-color').value || '#1a1a1a';
                let heroStorage = JSON.parse(localStorage.getItem('madani_hero')) || [];
                heroStorage.unshift({
                    id: Date.now(),
                    title: title,
                    desc: desc,
                    price: price,
                    oldPrice: oldPrice,
                    imgUrl: img,
                    bgColor: bgColor,
                    textColor: '#ffffff',
                    filterRule: ''
                });
                localStorage.setItem('madani_hero', JSON.stringify(heroStorage));
            } else {
                let products = JSON.parse(localStorage.getItem('madani_products')) || [];
                products.unshift({
                    id: Date.now(),
                    title: title,
                    price: price,
                    oldPrice: oldPrice,
                    qty: qty,
                    type: 'tshirts',
                    img: img,
                    fRule: ''
                });
                localStorage.setItem('madani_products', JSON.stringify(products));
                renderProducts();
            }
            
            alert('تمت إضافة المنتج بنجاح!');
            addProductForm.reset();
            if(heroExtras) heroExtras.style.display = 'none';
            productModal.classList.remove('active');
        });
    }

    // Initial render
    renderOrders();
    renderProducts();
});
