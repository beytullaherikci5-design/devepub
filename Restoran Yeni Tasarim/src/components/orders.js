async function updateOrdersDisplay() {
    const ordersList = document.getElementById('orders-list');
    ordersList.innerHTML = '<div class="loading">Yükleniyor...</div>';
    
    try {
        orders = await getOrders();
    } catch (error) {
        console.error('Siparişler yüklenemedi:', error);
        orders = [];
    }
    ordersList.innerHTML = '';
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="no-orders">Henüz sipariş yok</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderDiv = document.createElement('div');
        orderDiv.className = `order-item ${order.status}`;
        
        const itemsList = order.items.map(item => 
            `${item.name} x${item.quantity}`
        ).join(', ');
        
        let statusText = '';
        let statusClass = '';
        if (order.status === 'new') {
            statusText = 'Yeni Sipariş';
            statusClass = 'new';
        } else if (order.status === 'preparing') {
            statusText = 'Hazırlanıyor';
            statusClass = 'preparing';
        } else if (order.status === 'ready') {
            statusText = 'Hazır';
            statusClass = 'ready';
        }
        
        let buttons = '';
        if (order.status === 'new') {
            buttons = `
                <div class="order-actions">
                    <button class="btn-success" onclick="startPreparing(${order.id})">Hazırlanıyor</button>
                    <button class="btn-info" onclick="printOrder(${order.id})">Yazdır</button>
                </div>
            `;
        } else if (order.status === 'preparing') {
            buttons = `
                <div class="order-actions">
                    <button class="btn-success" onclick="markAsReady(${order.id})">Hazır</button>
                    <button class="btn-info" onclick="printOrder(${order.id})">Yazdır</button>
                </div>
            `;
        } else if (order.status === 'ready') {
            buttons = `
                <div class="order-actions">
                    <button class="btn-danger" onclick="completeOrder(${order.id})">Sipariş Sil (Ödendi)</button>
                    <button class="btn-info" onclick="printOrder(${order.id})">Yazdır</button>
                </div>
            `;
        }
        
        orderDiv.innerHTML = `
            <h4>
                Sipariş #${order.id}
                <span class="order-status ${statusClass}">${statusText}</span>
            </h4>
            <p><strong>Masa:</strong> ${order.tableNumber || 'Bilinmiyor'}</p>
            <p><strong>Saat:</strong> ${order.time}</p>
            <p><strong>Ürünler:</strong> ${itemsList}</p>
            <p><strong>Toplam:</strong> ${order.total}₺</p>
            ${buttons}
        `;
        
        ordersList.appendChild(orderDiv);
    });
}

async function startPreparing(orderId) {
    try {
        await updateOrderStatus(orderId, 'preparing');
        await updateOrdersDisplay();
    } catch (error) {
        console.error('Durum güncellenemedi:', error);
        alert('Hata oluştu!');
    }
}

async function markAsReady(orderId) {
    try {
        await updateOrderStatus(orderId, 'ready');
        await updateOrdersDisplay();
        alert('Sipariş hazır! Müşteri ödeme yapabilir.');
    } catch (error) {
        console.error('Durum güncellenemedi:', error);
        alert('Hata oluştu!');
    }
}

async function completeOrder(orderId) {
    if (!confirm('Müşteri ödeme yaptı mı? Sipariş silinecek.')) {
        return;
    }
    
    try {
        await deleteOrderAPI(orderId);
        await updateOrdersDisplay();
        alert('Sipariş tamamlandı ve silindi!');
    } catch (error) {
        console.error('Sipariş silinemedi:', error);
        alert('Hata oluştu!');
    }
}

async function printOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    try {
        // Web Serial API ile yazıcıya bağlan
        const port = await navigator.serial.requestPort();
        await port.open({ baudRate: 9600 });
        
        const writer = port.writable.getWriter();
        
        // ESC/POS komutları
        const ESC = 0x1B;
        const GS = 0x1D;
        
        // Yazıcıyı başlat
        await writer.write(new Uint8Array([ESC, 0x40]));
        
        // Ortalanmış, büyük yazı
        await writer.write(new Uint8Array([ESC, 0x61, 0x01])); // Ortala
        await writer.write(new Uint8Array([ESC, 0x21, 0x30])); // Büyük yazı
        await writer.write(new TextEncoder().encode('DeVe Coffee & Pub\n'));
        await writer.write(new Uint8Array([ESC, 0x21, 0x00])); // Normal yazı
        await writer.write(new TextEncoder().encode('================================\n'));
        
        // Sola hizala
        await writer.write(new Uint8Array([ESC, 0x61, 0x00]));
        await writer.write(new TextEncoder().encode(`Siparis No: #${order.id}\n`));
        await writer.write(new TextEncoder().encode(`Masa: ${order.tableNumber || 'Bilinmiyor'}\n`));
        await writer.write(new TextEncoder().encode(`Saat: ${order.time}\n`));
        await writer.write(new TextEncoder().encode(`Durum: ${order.status === 'new' ? 'Yeni' : order.status === 'preparing' ? 'Hazirlaniyor' : 'Hazir'}\n`));
        await writer.write(new TextEncoder().encode('================================\n'));
        
        // Ürünler
        for (const item of order.items) {
            await writer.write(new TextEncoder().encode(`${item.name}\n`));
            await writer.write(new TextEncoder().encode(`  ${item.quantity} x ${item.price}TL = ${item.price * item.quantity}TL\n`));
        }
        
        await writer.write(new TextEncoder().encode('================================\n'));
        
        // Toplam - Kalın yazı
        await writer.write(new Uint8Array([ESC, 0x21, 0x08])); // Kalın
        await writer.write(new TextEncoder().encode(`TOPLAM: ${order.total}TL\n`));
        await writer.write(new Uint8Array([ESC, 0x21, 0x00])); // Normal
        
        await writer.write(new TextEncoder().encode('\n\n\n'));
        
        // Kağıdı kes
        await writer.write(new Uint8Array([GS, 0x56, 0x00]));
        
        writer.releaseLock();
        await port.close();
        
        alert('Adisyon yazdirildi!');
    } catch (error) {
        console.error('Yazici hatasi:', error);
        // Hata durumunda eski yöntemle yazdır
        printOrderFallback(order);
    }
}

function printOrderFallback(order) {
    const printWindow = window.open('', '_blank', 'width=300,height=600');
    const itemsList = order.items.map(item => 
        `<tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.price * item.quantity}₺</td>
        </tr>`
    ).join('');
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Adisyon</title>
            <style>
                body { font-family: monospace; width: 280px; margin: 0; padding: 10px; font-size: 12px; }
                h1 { text-align: center; font-size: 16px; margin: 5px 0; }
                hr { border: 1px dashed #000; }
                table { width: 100%; border-collapse: collapse; }
                td { padding: 2px 0; }
                .total { font-weight: bold; font-size: 14px; text-align: right; margin-top: 10px; }
            </style>
        </head>
        <body>
            <h1>DeVe Coffee & Pub</h1>
            <hr>
            <p>Siparis: #${order.id}<br>
            Masa: ${order.tableNumber || 'Bilinmiyor'}<br>
            Saat: ${order.time}</p>
            <hr>
            <table>
                ${itemsList}
            </table>
            <hr>
            <div class="total">TOPLAM: ${order.total}₺</div>
            <script>
                window.onload = function() {
                    window.print();
                    window.onafterprint = function() {
                        window.close();
                    }
                }
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}
