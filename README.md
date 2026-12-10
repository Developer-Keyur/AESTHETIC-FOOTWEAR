<<<<<<< HEAD
# DK KICKS — Shoes & Footwear E-Commerce Platform

A complete, premium footwear e-commerce web application built with **React (Vite)** frontend, **Node.js / Express** backend, and **MongoDB (Mongoose)** database.

---

## 👟 Key Highlights
- **100% Shoes Only:** Every image and product across the entire store is genuine footwear.
- **Indian Rupees (₹):** Standardized ₹ INR currency across all prices, subtotals, delivery fees, and order totals.
- **Product Detail:** Single large main shoe image only (clean, distraction-free).
- **Separated Architecture:** Clean separation into `frontend/` and `backend/`.
- **Dynamic Admin Control Center:** Live MongoDB dashboard statistics (Sales in ₹, Orders, Products, Customers), full product CRUD with single image upload, and order status dispatch manager.

---

## 📁 Project Structure

```
DK-KICKS/
│
├── frontend/
│   ├── public/
│   │   └── shoe-favicon.svg
│   ├── src/
│   │   ├── components/       # Navbar, Footer, ProductCard
│   │   ├── context/          # AuthContext, CartContext
│   │   ├── pages/            # Home, Collection, ProductDetail, Cart, Orders, Auth
│   │   │   └── admin/        # AdminLayout, Dashboard, Products, Orders, Users
│   │   ├── services/         # Axios API Client & Endpoints
│   │   ├── App.jsx           # Main Router
│   │   ├── App.css           # Responsive Stylesheet
│   │   ├── index.css         # Core Design Tokens
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── backend/
    ├── config/
    │   ├── db.js             # Mongoose DB Connection
    │   └── seed.js           # Database Seeder (Users, Footwear, Orders)
    ├── controllers/
    │   ├── userController.js
    │   ├── productController.js
    │   └── orderController.js
    ├── middleware/
    │   ├── authMiddleware.js # JWT & Admin Guards
    │   └── uploadMiddleware.js # Multer Single Shoe Image Upload
    ├── models/
    │   ├── User.js
    │   ├── Product.js
    │   └── Order.js
    ├── routes/
    │   ├── userRoutes.js
    │   ├── productRoutes.js
    │   └── orderRoutes.js
    ├── uploads/              # Uploaded shoe image assets
    ├── server.js             # Express API Server
    ├── .env                  # Environment Variables
    └── package.json
```

---

## 🚀 Running Locally

### 1. Start MongoDB
Ensure MongoDB service is running locally on port `27017` (e.g., `mongodb://127.0.0.1:27017/DK_KICKS`).

### 2. Start Backend API
```bash
cd backend
npm install
node config/seed.js   # Seed initial footwear data & admin/user accounts
node server.js        # Server starts on port 5000
```

### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev           # Vite dev server runs at http://localhost:5173
```

---

## 🔑 Demo & Test Credentials
- **Admin Account:** `admin@dkkicks.com` / `admin123` *(Full access to Admin Dashboard, Product CRUD, Order Statuses, Users)*
- **Customer Account:** `user@dkkicks.com` / `user123` *(View past footwear purchases in ₹ INR)*
- *Quick auto-fill buttons are provided directly on the Login page for convenience.*
=======
# AESTHETIC-FOOTWEAR
 E-commerce website for aesthetic footwear.
>>>>>>> 5d821f5cfa2f2c6299248db6cb8dfe61ff3756dd
