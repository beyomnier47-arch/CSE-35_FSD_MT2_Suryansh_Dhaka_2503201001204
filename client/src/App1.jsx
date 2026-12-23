
import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  async function loadProducts() {
    const res = await fetch(`${API}/products`);
    setProducts(await res.json());
  }

  async function loadCart() {
    const res = await fetch(`${API}/cart`);
    setCart(await res.json());
  }

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  async function searchProducts(q) {
    const url = q
      ? `${API}/products/search?q=${encodeURIComponent(q)}`
      : `${API}/products`;

    const res = await fetch(url);
    setProducts(await res.json());
  }

  async function addToCart(product) {
    await fetch(`${API}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    loadCart();
  }

  async function updateQty(id, quantity) {
    await fetch(`${API}/cart/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity })
    });

    loadCart();
  }

  async function removeItem(id) {
    await fetch(`${API}/cart/${id}`, {
      method: "DELETE"
    });

    loadCart();
  }

  async function clearCart() {
    await fetch(`${API}/cart`, {
      method: "DELETE"
    });

    loadCart();
  }

  return (
    <div>
      <header>
        <h1>Shopping Store</h1>
        <p>🛒 Cart Items: {cart.reduce(
          (sum, item) => sum + item.quantity, 0
        )}</p>
      </header>

      <input
        placeholder="Search products..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          searchProducts(e.target.value);
        }}
      />

      <div className="layout">
        <ProductList
          products={products}
          addToCart={addToCart}
        />

        <Cart
          cart={cart}
          updateQty={updateQty}
          removeItem={removeItem}
          clearCart={clearCart}
        />
      </div>
    </div>
  );
}

export default App;
