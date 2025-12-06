// Stok yönetimi fonksiyonları

async function loadStockFromDB() {
    try {
        const stockData = await getStock();
        if (stockData && stockData.length > 0) {
            menuItems.forEach(item => {
                const savedItem = stockData.find(s => s.id === item.id);
                if (savedItem) {
                    item.stock = savedItem.stock;
                }
            });
        }
    } catch (error) {
        console.error('Stok yükleme hatası:', error);
    }
}

async function saveStockToDB() {
    const stockData = menuItems.map(item => ({
        id: item.id,
        name: item.name,
        stock: item.stock
    }));
    await updateStockAPI(stockData);
}

function updateStock(itemId, quantity) {
    const item = menuItems.find(m => m.id === itemId);
    if (item) {
        item.stock -= quantity;
        if (item.stock < 0) item.stock = 0;
        saveStockToDB();
    }
}

function addStock(itemId, quantity) {
    const item = menuItems.find(m => m.id === itemId);
    if (item) {
        item.stock += quantity;
        saveStockToDB();
    }
}

function displayStockManagement() {
    const stockList = document.getElementById('stock-list');
    stockList.innerHTML = '';
    
    menuItems.forEach(item => {
        const stockItem = document.createElement('div');
        stockItem.className = 'stock-item';
        
        let stockClass = '';
        if (item.stock === 0) stockClass = 'out-of-stock';
        else if (item.stock < 10) stockClass = 'low-stock';
        
        stockItem.innerHTML = `
            <div class="stock-info">
                <h4>${item.name}</h4>
                <span class="stock-amount ${stockClass}">Stok: ${item.stock}</span>
            </div>
            <div class="stock-controls">
                <input type="number" id="stock-input-${item.id}" min="1" value="10" style="width: 80px; padding: 8px; border-radius: 5px; border: 2px solid var(--accent);">
                <button class="btn-success" onclick="addStockToItem(${item.id})">Ekle</button>
                <button class="btn-danger" onclick="removeStockFromItem(${item.id})">Eksilt</button>
            </div>
        `;
        
        stockList.appendChild(stockItem);
    });
}

function addStockToItem(itemId) {
    const input = document.getElementById(`stock-input-${itemId}`);
    const quantity = parseInt(input.value);
    
    if (quantity > 0) {
        addStock(itemId, quantity);
        displayStockManagement();
        alert('Stok eklendi!');
    }
}

function removeStockFromItem(itemId) {
    const input = document.getElementById(`stock-input-${itemId}`);
    const quantity = parseInt(input.value);
    
    if (quantity > 0) {
        const item = menuItems.find(m => m.id === itemId);
        if (item && item.stock >= quantity) {
            updateStock(itemId, quantity);
            displayStockManagement();
            alert('Stok eksiltildi!');
        } else {
            alert('Yetersiz stok!');
        }
    }
}

function checkStockAvailability(itemId, quantity) {
    const item = menuItems.find(m => m.id === itemId);
    return item && item.stock >= quantity;
}
