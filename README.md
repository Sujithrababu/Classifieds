Local Classifieds Marketplace 🚀

Backend
Frontend

✨ Features
Feature	Description
User Authentication	Secure login/register with JWT
Product Management	CRUD operations (create/read/update/delete own products)
Advanced Search	Filter by category, price, location, sort/paginate
My Listings	View/manage personal listings
Product Details	Views counter, seller info, images
Responsive Design	Tailwind CSS, mobile-first
Protected Routes	Auth context & private pages

🛠 Tech Stack
Frontend: React 18 + React Router + Axios + Tailwind CSS
Backend: Node.js + Express + MongoDB (Mongoose) + JWT + Multer
Other: CORS, bcrypt, dotenv

🚀 Quick Start
Prerequisites
Node.js 18+
MongoDB (local or Atlas)
1. Clone & Install
git clone &lt;your-repo&gt; local-classifieds
cd local-classifieds

2. Backend Setup
cd backend
npm install
cp .env.example .env  # Add MONGODB_URI (if .env.example doesn't exist, create with MONGODB_URI=mongodb://localhost:27017/classifieds&#10;JWT_SECRET=your_secret)
npm run dev
> Server: http://localhost:5000

3. Frontend Setup

cd ../frontend
npm install
npm start
> App: http://localhost:3000

📁 Project Structure

local-classifieds/
├── backend/          # Express API
│   ├── models/       # User, Product schemas
│   ├── routes/       # auth.js, products.js
│   ├── middleware/   # auth.js
│   └── server.js
├── frontend/         # React App
│   ├── src/
│   │   ├── pages/    # Home, Products, AddProduct, etc.
│   │   ├── components/
│   │   └── contexts/ # AuthContext
└── README.md

📖 API Documentation
Endpoint	Method	Auth	Description
/api/auth/register	POST	-	Create account
/api/auth/login	POST	-	Login
/api/products	GET	-	List products (?category=electronics&price_lte=100)
/api/products/:id	GET	-	Details
/api/products	POST	✅	Add product
/api/products/:id	PUT/DELETE	✅	Edit/delete own
/api/products/user/my-products	GET	✅	My products


🔧 .env (backend)

MONGODB_URI=mongodb://localhost:27017/classifieds
JWT_SECRET=supersecretkey
PORT=5000
🤝 Contributing
Fork → Branch → Commit → PR

