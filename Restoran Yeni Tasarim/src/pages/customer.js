function loadCustomerPanel() {
    const menuContainer = document.getElementById('menu-items');
    menuContainer.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='📷 ${item.name}'">
            </div>
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <div class="category">${item.category}</div>
                <div class="description">${item.description}</div>
                <div class="menu-item-footer">
                    <div>
                        <span class="price">${item.price}₺</span>
                        ${item.stock < 10 ? `<div style="color: #dc3545; font-size: 0.85em; margin-top: 5px;">Stok: ${item.stock}</div>` : ''}
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-display" id="qty-${item.id}">0</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button style="width: 100%; margin-top: 15px;" onclick="addToCart(${item.id})">Sepete Ekle</button>
            </div>
        `;
        menuContainer.appendChild(menuItem);
    });
    
    updateCartDisplay();
}
