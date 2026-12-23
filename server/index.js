
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const API = "https://dummyjson.com/products";

let cart = [];

// Get all products
app.get("/products", async (req, res) => {
  try {
    const response = await fetch(API);
    const data = await response.json();
    res.json(data.products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// Search products (keep this before /products/:id)
app.get("/products/search", async (req, res) => {
  try {
    const q = req.query.q || "";
    const response = await fetch(
      `${API}/search?q=${encodeURIComponent(q)}`
    );
    const data = await response.json();
    res.json(data.products);
  } catch (err) {
    res.status(500).json({ message: "Search failed" });
  }
});

// Get product by ID
app.get("/products/:id", async (req, res) => {
  try {
    const response = await fetch(`${API}/${req.params.id}`);

    if (!response.ok) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(await response.json());
  } catch (err) {
    res.status(500).json({ message: "Error fetching product" });
  }
});

// Add item to cart
app.post("/cart", async (req, res) => {
  const { id, title, price, thumbnail } = req.body;

  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, title, price, thumbnail, quantity: 1 });
  }

  res.json(cart);
});

// Show cart
app.get("/cart", (req, res) => {
  res.json(cart);
});

// Update quantity
app.put("/cart/:id", (req, res) => {
  const item = cart.find(p => p.id === Number(req.params.id));

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  item.quantity = Number(req.body.quantity);

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== item.id);
  }

  res.json(cart);
});

// Delete one item
app.delete("/cart/:id", (req, res) => {
  cart = cart.filter(p => p.id !== Number(req.params.id));
  res.json(cart);
});

// Clear cart
app.delete("/cart", (req, res) => {
  cart = [];
  res.json(cart);
});

// Cart summary
app.get("/cart/summary", (req, res) => {
  const totalItems = cart.reduce(
    (sum, p) => sum + p.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, p) => sum + p.price * p.quantity, 0
  );

  res.json({ totalItems, totalPrice });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
