// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8000;



// Middleware to serve static files (html, css, js) from public folder
app.use(express.static(path.join(__dirname, 'public')));

// API: all products
app.get('/api/products', (req, res) => {
  res.json({
    newArrivals,
    bestSellers
  });
});

// API: one product by id
app.get('/api/product/:id', (req, res) => {
  const pid = parseInt(req.params.id);
  const all = [...newArrivals, ...bestSellers];
  const prod = all.find(p => p.id === pid);
  if (!prod) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(prod);
});

// (Optional) API: get cart, update cart, etc.
// For now, we’ll handle cart purely on client side via localStorage or similar

// Routes: serve HTML pages
app.get('/clothes', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.get('/product', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'product1.html'));
});
app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cart.html'));
});

// Start server
Server.listner(7000,()=>{
    console.log("server is running on port 7000");
})
