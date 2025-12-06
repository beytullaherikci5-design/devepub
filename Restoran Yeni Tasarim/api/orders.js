import { connectToDatabase } from './db.js';

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
    
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    try {
    const db = await connectToDatabase();
    const orders = db.collection('orders');
    
    if (req.method === 'GET') {
        const allOrders = await orders.find({}).toArray();
        return res.json(allOrders);
    }
    
    if (req.method === 'POST') {
        const order = req.body;
        order.createdAt = new Date();
        await orders.insertOne(order);
        return res.json({ success: true, order });
    }
    
    if (req.method === 'PUT') {
        const { id, status } = req.body;
        await orders.updateOne({ id: parseInt(id) }, { $set: { status } });
        return res.json({ success: true });
    }
    
    if (req.method === 'DELETE') {
        const { id } = req.query;
        await orders.deleteOne({ id: parseInt(id) });
        return res.json({ success: true });
    }
    
    return res.status(405).json({ error: 'Method not allowed' });
    } catch (error) {
        console.error('Orders API Error:', error);
        return res.status(500).json({ error: error.message });
    }
}
