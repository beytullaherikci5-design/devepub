const menuItems = [
    { 
        id: 1, 
        name: "Makarna", 
        price: 45, 
        category: "Ana Yemek",
        image: "images/makarna.jpg",
        description: "Özel soslu makarna",
        stock: 50
    },
    { 
        id: 2, 
        name: "Sezar Salata", 
        price: 35, 
        category: "Salata",
        image: "images/salata.jpg",
        description: "Taze marul ve parmesan",
        stock: 30
    },
    { 
        id: 3, 
        name: "Tavuk Şiş", 
        price: 65, 
        category: "Ana Yemek",
        image: "images/tavuk-sis.jpg",
        description: "Izgara tavuk şiş",
        stock: 40
    },
    { 
        id: 4, 
        name: "Patlıcan Kebabı", 
        price: 70, 
        category: "Ana Yemek",
        image: "images/patlican-kebabi.jpg",
        description: "Közlenmiş patlıcan",
        stock: 35
    },
    { 
        id: 5, 
        name: "Sultan Kebabı", 
        price: 85, 
        category: "Ana Yemek",
        image: "images/sultan-kebabi.jpg",
        description: "Özel karışık kebap",
        stock: 25
    },
    { 
        id: 6, 
        name: "Maden Suyu", 
        price: 8, 
        category: "İçecek",
        image: "images/maden-suyu.jpg",
        description: "Soğuk maden suyu",
        stock: 100
    },
    { 
        id: 7, 
        name: "Bira", 
        price: 25, 
        category: "İçecek",
        image: "images/bira.jpg",
        description: "Soğuk bira",
        stock: 80
    }
];

function saveToDatabase(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadFromDatabase(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

let cart = loadFromDatabase('cart');
let orders = loadFromDatabase('orders');
