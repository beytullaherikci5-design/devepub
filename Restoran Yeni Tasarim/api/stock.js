import { connectToDatabase } from './db.js';

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
    
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    try {
    const db = await connectToDatabase();
    const stock = db.collection('stock');
    
    if (req.method === 'GET') {
        const allStock = await stock.find({}).toArray();
        return res.json(allStock);
    }
    
    if (req.method === 'POST') {
        const stockData = req.body;
        await stock.deleteMany({});
        await stock.insertMany(stockData);
        return res.json({ success: true });
    }
    
    if (req.method === 'PUT') {
        const { id, stock: newStock } = req.body;
        await stock.updateOne({ id: parseInt(id) }, { $set: { stock: newStock } });
        return res.json({ success: true });
    }
    
    return res.status(405).json({ error: 'Method not allowed' });
    } catch (error) {
        console.error('Stock API Error:', error);
        return res.status(500).json({ error: error.message });
    }
}
