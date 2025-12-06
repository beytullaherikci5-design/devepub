// Ürün miktarlarını takip et
const quantities = {};

function updateQuantity(itemId, change) {
    if (!quantities[itemId]) {
        quantities[itemId] = 0;
    }
    
    quantities[itemId] += change;
    
    if (quantities[itemId] < 0) {
        quantities[itemId] = 0;
    }
    
    document.getElementById(`qty-${itemId}`).textContent = quantities[itemId];
}

function addToCart(itemId) {
    const qty = quantities[itemId] || 0;
    
    if (qty === 0) {
        alert('Lütfen miktar seçin!');
        return;
    }
    
    // Stok kontrolü
    if (!checkStockAvailability(itemId, qty)) {
        alert('Yetersiz stok! Lütfen daha az miktar seçin.');
        return;
    }
    
    const item = menuItems.find(m => m.id === itemId);
    const existingItem = cart.find(c => c.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...item, quantity: qty });
    }
    
    // Miktarı sıfırla
    quantities[itemId] = 0;
    document.getElementById(`qty-${itemId}`).textContent = 0;
    
    saveToDatabase('cart', cart);
    updateCartDisplay();
    alert(`${item.name} sepete eklendi!`);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveToDatabase('cart', cart);
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="color: white; text-align: center;">Sepet boş</p>';
        return;
    }
    
    let total = 0;
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name} x${item.quantity}</div>
                <div class="cart-item-price">${item.price}₺ x ${item.quantity} = ${item.price * item.quantity}₺</div>
            </div>
            <button onclick="removeFromCart(${item.id})">Sil</button>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    const totalDiv = document.createElement('div');
    totalDiv.innerHTML = `<strong>Toplam: ${total}₺</strong>`;
    cartItems.appendChild(totalDiv);
}

async function createOrder() {
    if (cart.length === 0) {
        alert('Sepet boş!');
        return;
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const tableNumber = urlParams.get('masa') || 'Bilinmiyor';
    
    const order = {
        id: Date.now(),
        tableNumber: tableNumber,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        time: new Date().toLocaleTimeString('tr-TR'),
        status: 'new'
    };
    
    // Stoktan düş
    order.items.forEach(item => {
        const menuItem = menuItems.find(m => m.id === item.id);
        if (menuItem) {
            menuItem.stock -= item.quantity;
            if (menuItem.stock < 0) menuItem.stock = 0;
        }
    });
    
    await saveStockToDB();
    await createOrderAPI(order);
    
    cart = [];
    saveToDatabase('cart', cart);
    updateCartDisplay();
    alert('Sipariş başarıyla oluşturuldu!');
}
