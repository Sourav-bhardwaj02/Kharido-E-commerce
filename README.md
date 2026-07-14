# 🛍️ Kharido - E-Commerce Web Application

Kharido is a modern, full-stack e-commerce web application designed to provide a seamless online shopping experience. Users can browse products, search items, manage their cart, securely place orders, and track purchases, while administrators can efficiently manage products, categories, orders, and customers through a dedicated dashboard.

---

## ✨ Features

### 👤 User Features
- User Registration & Login
- Secure Authentication (JWT)
- Browse Products
- Product Categories
- Advanced Search & Filtering
- Product Details Page
- Shopping Cart
- Wishlist
- Checkout Process
- Order History
- User Profile Management
- Responsive Design

### 🛒 Shopping Features
- Add to Cart
- Remove from Cart
- Update Quantity
- Apply Coupons
- Price Calculation
- Shipping Charges
- Order Summary
- Payment Integration
- Order Confirmation

### 🔐 Admin Features
- Admin Dashboard
- Product Management (CRUD)
- Category Management
- Order Management
- User Management
- Inventory Management
- Sales Analytics
- Revenue Dashboard

---

# 🏗️ Tech Stack

## Frontend
- React.js
- Tailwind CSS
- React Router
- Axios
- Context API / Redux

## Backend
- Node.js
- Express.js
- JWT Authentication
- REST API

## Database
- MongoDB
- Mongoose ODM

## Cloud & Deployment
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas

---

# 📁 Project Structure

```
Kharido/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/Kharido.git
```

```bash
cd Kharido
```

---

## Install Frontend

```bash
cd frontend
npm install
```

---

## Install Backend

```bash
cd ../backend
npm install
```

---

# ▶️ Run the Application

### Start Backend

```bash
npm run dev
```

### Start Frontend

```bash
cd ../frontend
npm run dev
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

NODE_ENV=development

CLIENT_URL=http://localhost:5173
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/profile |

---

## Products

| Method | Endpoint |
|---------|----------|
| GET | /api/products |
| GET | /api/products/:id |
| POST | /api/products |
| PUT | /api/products/:id |
| DELETE | /api/products/:id |

---

## Cart

| Method | Endpoint |
|---------|----------|
| GET | /api/cart |
| POST | /api/cart |
| PUT | /api/cart/:id |
| DELETE | /api/cart/:id |

---

## Orders

| Method | Endpoint |
|---------|----------|
| POST | /api/orders |
| GET | /api/orders |
| GET | /api/orders/:id |

---

# 📸 Screenshots

## Home Page

```
(Add Screenshot Here)
```

## Product Page

```
(Add Screenshot Here)
```

## Cart Page

```
(Add Screenshot Here)
```

## Admin Dashboard

```
(Add Screenshot Here)
```

---

# 🚀 Future Enhancements

- AI Product Recommendations
- Product Reviews & Ratings
- Live Chat Support
- Email Notifications
- Wishlist Sharing
- Dark Mode
- Multi-language Support
- Multi-vendor Marketplace
- Razorpay/Stripe Payment Integration
- Real-time Order Tracking
- PWA Support

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Create a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Sourav Bhardwaj**

- GitHub: https://github.com/Sourav-bhardwaj02
- Portfolio: https://web-os-portfolio-xi.vercel.app/
- LinkedIn: https://www.linkedin.com/in/sourav-bhardwaj02/

---

⭐ If you like this project, don't forget to star the repository!
