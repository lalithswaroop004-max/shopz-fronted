
function Cart({ cartItems, removeItem }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart">
      <h2>Shopping Cart</h2>

      {cartItems.map((item) => (
        <div className="cart-item" key={item._id}>
          <h3>{item.name}</h3>

          <p>Price: ₹{item.price}</p>

          <p>Quantity: {item.quantity}</p>

          <button onClick={() => removeItem(item._id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total Amount: ₹{total}</h3>

      <button onClick={() => window.location.href = "/checkout"}>
        Proceed to Checkout
      </button>
    </section>
  );
}

export default Cart;

