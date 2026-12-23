function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartItems.length === 0) {
    return <h1>Cart Empty! 😔</h1>
  }

  return (
    <div>
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.id} style={{ display: "flex", gap: "20px", alignItems: "center", border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
          <img src={item.image} alt={item.name} width="100" />
          <h3>{item.name}</h3>
          <p>Qty: {item.qty}</p>
          <p>Rs. {item.price * item.qty}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h2>Total: Rs. {total}</h2>
      <button>Checkout</button>
    </div>
  );
}

export default Cart;