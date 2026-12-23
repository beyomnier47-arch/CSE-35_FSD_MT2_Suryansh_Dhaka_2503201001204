
function Cart({ cart, updateQty, removeItem, clearCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />

          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>

            <button onClick={() =>
              updateQty(item.id, item.quantity - 1)
            }>
              -
            </button>

            <span> {item.quantity} </span>

            <button onClick={() =>
              updateQty(item.id, item.quantity + 1)
            }>
              +
            </button>

            <button onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ${total.toFixed(2)}</h3>

      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}

export default Cart;
