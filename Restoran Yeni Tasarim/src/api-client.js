const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? null  // localhost: localStorage kullan
    : '/api'; // Vercel: API kullan

async function getOrders() {
    if (!API_URL) return loadFromDatabase('orders');
    try {
        const response = await fetch(`${API_URL}/orders`);
        return await response.json();
    } catch (error) {
        return loadFromDatabase('orders');
    }
}

async function createOrderAPI(order) {
    if (!API_URL) {
        let orders = loadFromDatabase('orders');
        orders.push(order);
        saveToDatabase('orders', orders);
        return { success: true, order };
    }
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        });
        return await response.json();
    } catch (error) {
        let orders = loadFromDatabase('orders');
        orders.push(order);
        saveToDatabase('orders', orders);
        return { success: true, order };
    }
}

async function updateOrderStatus(orderId, status) {
    if (!API_URL) {
        let orders = loadFromDatabase('orders');
        const order = orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            saveToDatabase('orders', orders);
        }
        return { success: true };
    }
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: orderId, status })
        });
        return await response.json();
    } catch (error) {
        let orders = loadFromDatabase('orders');
        const order = orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            saveToDatabase('orders', orders);
        }
        return { success: true };
    }
}

async function deleteOrderAPI(orderId) {
    if (!API_URL) {
        let orders = loadFromDatabase('orders');
        orders = orders.filter(o => o.id !== orderId);
        saveToDatabase('orders', orders);
        return { success: true };
    }
    try {
        const response = await fetch(`${API_URL}/orders?id=${orderId}`, {
            method: 'DELETE'
        });
        return await response.json();
    } catch (error) {
        let orders = loadFromDatabase('orders');
        orders = orders.filter(o => o.id !== orderId);
        saveToDatabase('orders', orders);
        return { success: true };
    }
}

async function getStock() {
    if (!API_URL) {
        const stockData = loadFromDatabase('menuStock');
        return stockData.length > 0 ? stockData : menuItems.map(item => ({
            id: item.id,
            name: item.name,
            stock: item.stock
        }));
    }
    try {
        const response = await fetch(`${API_URL}/stock`);
        return await response.json();
    } catch (error) {
        const stockData = loadFromDatabase('menuStock');
        return stockData.length > 0 ? stockData : menuItems.map(item => ({
            id: item.id,
            name: item.name,
            stock: item.stock
        }));
    }
}

async function updateStockAPI(stockData) {
    if (!API_URL) {
        saveToDatabase('menuStock', stockData);
        return { success: true };
    }
    try {
        const response = await fetch(`${API_URL}/stock`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(stockData)
        });
        return await response.json();
    } catch (error) {
        saveToDatabase('menuStock', stockData);
        return { success: true };
    }
}

async function updateSingleStock(itemId, stock) {
    if (!API_URL) {
        let stockData = loadFromDatabase('menuStock');
        const item = stockData.find(s => s.id === itemId);
        if (item) {
            item.stock = stock;
            saveToDatabase('menuStock', stockData);
        }
        return { success: true };
    }
    try {
        const response = await fetch(`${API_URL}/stock`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: itemId, stock })
        });
        return await response.json();
    } catch (error) {
        let stockData = loadFromDatabase('menuStock');
        const item = stockData.find(s => s.id === itemId);
        if (item) {
            item.stock = stock;
            saveToDatabase('menuStock', stockData);
        }
        return { success: true };
    }
}
