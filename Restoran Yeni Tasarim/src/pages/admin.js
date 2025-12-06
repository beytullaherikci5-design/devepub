function loadAdminPanel() {
    updateOrdersDisplay();
    
    // Her 5 saniyede bir siparişleri yenile
    setInterval(() => {
        updateOrdersDisplay();
    }, 5000);
}
