# 🛒 ShopKart – Full-Stack E-Commerce Website

ShopKart is a full-stack e-commerce web application that allows users to explore products, add items to their cart, place orders, and manage their shopping experience through a user-friendly interface.

## 🚀 Features

- User Registration and Login
- Secure Authentication using JWT
- Browse and Explore Products
- Product Categories
- Add to Cart and Remove from Cart
- Update Product Quantity
- Order Placement
- Order Confirmation Page
- Responsive User Interface
- MongoDB Database Integration

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- Mongoose

### Tools
- Visual Studio Code
- Git and GitHub
- Postman
- npm

## 📁 Project Structure

```text
ShopKart/
│
├── Client/
│   └── src/
│       ├── Data/
│       ├── components/
│       └── App.js
│
├── Server/
│   ├── Data/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Jaypal73/ShopKart.git
```

### 2. Navigate to Project Folder

```bash
cd ShopKart
```

### 3. Install Frontend Dependencies

```bash
cd Client
npm install
```

### 4. Start Frontend

```bash
npm run dev
```

### 5. Install Backend Dependencies

Open another terminal:

```bash
cd Server
npm install
```

### 6. Start Backend

```bash
npm start
```

*Note: Use the start commands configured in your respective package.json files.*

## 🔐 Environment Variables

Create a `.env` file inside the Server folder and configure your environment variables.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never upload your actual database credentials or JWT secret to GitHub.

## 🔄 Application Workflow

1. User opens the ShopKart website.
2. User browses available products.
3. User adds products to the shopping cart.
4. User reviews cart items.
5. User places an order.
6. Order confirmation page displays the order status.

## 🎯 Project Objective

The main objective of ShopKart is to develop a practical full-stack e-commerce application and understand how frontend, backend, REST APIs, authentication, and databases work together.

## 👨‍💻 Developer

**Jayprakash Pal**

GitHub: [Jaypal73](https://github.com/Jaypal73)

Project: [ShopKart Repository](https://github.com/Jaypal73/ShopKart)

---

⭐ If you like this project, consider giving it a star on GitHub!

**ShopKart – Your Shopping Experience, Simplified.**