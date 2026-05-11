const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve uploaded images as static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Kharido.shop Backend ✅', version: '1.0.0' });
});

// ─── Seed Data ────────────────────────────────────────────────────────────────
const User = require('./models/User');
const Product = require('./models/Product');

const seedUsers = [
  {
    userId: 'admin_1',
    name: 'Admin User',
    email: 'admin@kharido.shop',
    password: 'Admin@123',
    phone: '+91 99999 00000',
    address: 'Kharido HQ, Connaught Place, New Delhi - 110001',
    role: 'admin',
  },
  {
    userId: 'customer_1',
    name: 'Rahul Sharma',
    email: 'customer@kharido.shop',
    password: 'Customer@123',
    phone: '+91 98765 43210',
    address: '42, MG Road, Lajpat Nagar, New Delhi - 110024',
    role: 'customer',
  },
];

const seedProducts = [
  { id: '1', title: 'Wireless Bluetooth Headphones with Noise Cancellation', price: 2499, originalPrice: 3999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', rating: 4.5, reviewCount: 234, category: 'Electronics', isNewArrival: true, isCODAvailable: true, description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.', stock: 50, visibility: 'published' },
  { id: '2', title: "Stylish Women's Cotton Kurti Set", price: 899, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&q=80', rating: 4.3, reviewCount: 156, category: 'Fashion', isCODAvailable: true, description: 'Comfortable and stylish cotton kurti set perfect for daily wear.', stock: 25, visibility: 'published' },
  { id: '3', title: 'Smart Fitness Watch with Heart Rate Monitor', price: 3499, originalPrice: 4999, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', rating: 4.6, reviewCount: 89, category: 'Electronics', isNewArrival: true, isCODAvailable: true, description: 'Advanced fitness tracking with GPS, heart rate monitoring, and smartphone connectivity.', stock: 30, visibility: 'published' },
  { id: '4', title: 'Premium Kitchen Non-Stick Cookware Set', price: 1999, originalPrice: 2999, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80', rating: 4.4, reviewCount: 167, category: 'Home & Kitchen', isCODAvailable: true, description: '5-piece non-stick cookware set with heat-resistant handles.', stock: 40, visibility: 'published' },
  { id: '5', title: "Men's Casual Sneakers", price: 1799, originalPrice: 2499, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80', rating: 4.2, reviewCount: 201, category: 'Fashion', isCODAvailable: true, description: 'Comfortable casual sneakers with breathable material and cushioned sole.', stock: 60, visibility: 'published' },
  { id: '6', title: 'Portable Power Bank 20000mAh', price: 1299, originalPrice: 1799, image: 'https://images.unsplash.com/photo-1609592306955-f32cc1ea5c4e?w=400&q=80', rating: 4.5, reviewCount: 143, category: 'Electronics', isCODAvailable: true, description: 'High-capacity power bank with fast charging and multiple USB ports.', stock: 35, visibility: 'published' },
  { id: '7', title: 'Decorative Table Lamp', price: 1199, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', rating: 4.1, reviewCount: 78, category: 'Home & Kitchen', isNewArrival: true, isCODAvailable: true, description: 'Modern decorative table lamp with adjustable brightness.', stock: 20, visibility: 'published' },
  { id: '8', title: 'Wireless Phone Charger Stand', price: 799, originalPrice: 1199, image: 'https://images.unsplash.com/photo-1616400619175-5beda3a17896?w=400&q=80', rating: 4.3, reviewCount: 92, category: 'Electronics', isCODAvailable: true, description: 'Fast wireless charging stand compatible with all Qi-enabled devices.', stock: 45, visibility: 'published' },
];

async function seedDB() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      await User.insertMany(seedUsers);
      console.log('✅ Users seeded (admin + customer)');
    }
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(seedProducts);
      console.log('✅ Products seeded (8 products)');
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
}

// ─── Connect & Start ──────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI ||
  'mongodb+srv://souravbhardwaj2005_db_user:VqvKfYGGKHJDmiAt@kharido.q3wv3ib.mongodb.net/kharido?appName=Kharido';

console.log('🔌 Connecting to MongoDB...');

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');
    await seedDB();
    app.listen(PORT, () => console.log(`🚀 Server → http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB failed:', err.message);
    app.listen(PORT, () => console.log(`🚀 Server (no DB) → http://localhost:${PORT}`));
  });
