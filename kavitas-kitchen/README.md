# 🍜 Kavita's Kitchen — Full-Stack E-Commerce

Authentic homemade Indian snacks & sweets e-commerce platform built with the MERN stack + Razorpay + Cloudinary.

---

## 🗂 Project Structure

```
kavitas-kitchen/
├── backend/                   # Node.js + Express API
│   ├── config/
│   │   └── cloudinary.js      # Cloudinary + Multer config
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT protect + adminOnly
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── adminRoutes.js
│   │   └── uploadRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/                  # React + Vite
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── ProductCard.jsx
    │   │   │   ├── CartDrawer.jsx
    │   │   │   ├── ProtectedRoute.jsx
    │   │   │   └── AdminRoute.jsx
    │   │   └── layout/
    │   │       ├── Navbar.jsx
    │   │       └── Footer.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── CartContext.jsx
    │   ├── pages/
    │   │   ├── user/
    │   │   │   ├── HomePage.jsx
    │   │   │   ├── ProductsPage.jsx
    │   │   │   ├── ProductDetailPage.jsx
    │   │   │   ├── LoginPage.jsx
    │   │   │   ├── RegisterPage.jsx
    │   │   │   ├── CheckoutPage.jsx
    │   │   │   ├── OrdersPage.jsx
    │   │   │   ├── OrderDetailPage.jsx
    │   │   │   ├── WishlistPage.jsx
    │   │   │   └── ProfilePage.jsx
    │   │   └── admin/
    │   │       ├── AdminLayout.jsx
    │   │       ├── AdminDashboard.jsx
    │   │       ├── AdminProducts.jsx
    │   │       ├── AdminOrders.jsx
    │   │       ├── AdminUsers.jsx
    │   │       └── ProductForm.jsx
    │   ├── services/
    │   │   └── api.js          # Axios instance + all API calls
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚙️ Prerequisites

- **Node.js** v18+
- **MongoDB** (local or Atlas)
- **Cloudinary** account (free tier works)
- **Razorpay** account (test mode keys work)

---

## 🚀 Step-by-Step Setup

### 1. Clone / Download the Project

```bash
git clone https://github.com/yourusername/kavitas-kitchen.git
cd kavitas-kitchen
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Copy the example env file and fill it in:

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development

# MongoDB — local:
MONGO_URI=mongodb://localhost:27017/kavitas-kitchen
# OR Atlas:
# MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/kavitas-kitchen

# JWT (change this to a long random string in production)
JWT_SECRET=kavitas_secret_key_change_me_in_production
JWT_EXPIRE=7d

# Cloudinary (get from cloudinary.com → Dashboard)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay (get from razorpay.com → Settings → API Keys)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Frontend URL for CORS
FRONTEND_URL=http://localhost:5173
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

Copy the env file:

```bash
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
mongod
# Or if using Homebrew on Mac:
brew services start mongodb-community
```

**Or use MongoDB Atlas** — paste the connection string in `MONGO_URI`.

### 5. Run the Application

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

---

## 👑 Create Your First Admin User

1. Register a new account at `http://localhost:5173/register`
2. Open MongoDB shell or Compass and run:

```js
// In mongosh:
use kavitas-kitchen
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { isAdmin: true } }
)
```

3. Log in — you'll see the **Admin Panel** link in the navbar.

---

## 🔑 API Endpoints Reference

### Auth
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/auth/register` | Public | Register user |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/profile` | Private | Get profile |
| PUT | `/api/auth/profile` | Private | Update profile |
| POST | `/api/auth/wishlist/:id` | Private | Toggle wishlist |

### Products
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/products` | Public | Get all (search/filter/paginate) |
| GET | `/api/products/featured` | Public | Get featured |
| GET | `/api/products/:id` | Public | Get single |
| POST | `/api/products` | **Admin** | Create (with image) |
| PUT | `/api/products/:id` | **Admin** | Update |
| DELETE | `/api/products/:id` | **Admin** | Delete |

### Orders
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/orders` | Private | Place order |
| GET | `/api/orders/my-orders` | Private | My orders |
| GET | `/api/orders/:id` | Private | Order detail |
| GET | `/api/orders` | **Admin** | All orders |
| PUT | `/api/orders/:id/status` | **Admin** | Update status |

### Payment
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/payment/create-order` | Private | Create Razorpay order |
| POST | `/api/payment/verify` | Private | Verify signature |
| POST | `/api/payment/failed` | Private | Mark failed |

### Admin
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/admin/dashboard` | **Admin** | Analytics |
| GET | `/api/admin/users` | **Admin** | All users |
| PUT | `/api/admin/users/:id/toggle-admin` | **Admin** | Toggle admin |

---

## 💳 Razorpay Setup Guide

1. Go to [razorpay.com](https://razorpay.com) → Create account
2. Go to **Settings → API Keys → Generate Test Keys**
3. Copy `Key ID` and `Key Secret` into your `.env` files
4. For production: activate your account and generate Live Keys
5. Update `NODE_ENV=production` in backend `.env`

**Test Card for Razorpay:**
- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: `1234`

---

## ☁️ Cloudinary Setup Guide

1. Go to [cloudinary.com](https://cloudinary.com) → Create free account
2. Go to **Dashboard** → copy Cloud Name, API Key, API Secret
3. Paste into `backend/.env`
4. Images will auto-compress and be stored in `kavitas-kitchen/products/` folder

---

## 🌐 Deploying to Production

### Backend (Render / Railway)
1. Push to GitHub
2. Connect repo on [render.com](https://render.com)
3. Set all `.env` variables in the dashboard
4. Build command: `npm install`
5. Start command: `node server.js`

### Frontend (Vercel / Netlify)
1. Update `VITE_API_URL` to your deployed backend URL
2. Connect repo on [vercel.com](https://vercel.com)
3. Framework preset: **Vite**
4. Add environment variables in dashboard

---

## 📤 Push to GitHub

```bash
cd kavitas-kitchen

# Initialize git
git init

# Stage all files
git add .

# First commit
git commit -m "🎉 Initial commit: Kavita's Kitchen full-stack e-commerce"

# Set main branch
git branch -M main

# Add your GitHub repo (create it on github.com first)
git remote add origin https://github.com/yourusername/kavitas-kitchen.git

# Push
git push -u origin main
```

---

## 🛍️ Product Categories

| Category | Description |
|----------|-------------|
| achar | Tangy pickles |
| papad | Sun-dried wafers |
| mathari | Flaky snacks |
| namak-pare | Salted crisps |
| sev | Crispy gram flour strings |
| bhujia | Spiced namkeen |
| chivda | Flattened rice mix |
| khakra | Crispy flatbread |
| laddoos | Sweet ball desserts |
| barfi | Milk-based sweets |
| gujiya | Stuffed pastries |
| mixture | Mixed namkeen |
| chakli | Spiral rice flour snack |
| murukku | South Indian crispy snack |
| other | Miscellaneous |

---

## ✨ Features Summary

| Feature | Status |
|---------|--------|
| JWT Authentication | ✅ |
| bcrypt Password Hashing | ✅ |
| Admin Role Guard Middleware | ✅ |
| Product CRUD (Admin only) | ✅ |
| Cloudinary Image Upload | ✅ |
| Search + Filter + Sort + Pagination | ✅ |
| Cart (localStorage persisted) | ✅ |
| Wishlist | ✅ |
| Razorpay Payment + Signature Verify | ✅ |
| COD Payment Option | ✅ |
| Order Tracking Timeline | ✅ |
| Admin Dashboard Analytics | ✅ |
| Monthly Revenue Chart | ✅ |
| Top Products List | ✅ |
| Protected Routes | ✅ |
| Toast Notifications | ✅ |
| Loading Spinners | ✅ |
| Mobile Responsive | ✅ |

---

## 🤝 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6 |
| Styling | Vanilla CSS (design system), Google Fonts |
| State | React Context API |
| HTTP | Axios |
| Notifications | react-hot-toast |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Images | Cloudinary + Multer |
| Payments | Razorpay |

---

Made with ❤️ for **Kavita's Kitchen** 🍜
