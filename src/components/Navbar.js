function Navbar({ cartCount }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "15px", background: "#333", color: "white" }}>
      <h2>MyStore</h2>
      <div>
        <span style={{ marginRight: "20px" }}>Home</span>
        <span style={{ marginRight: "20px" }}>Products</span>
        <span>Cart ({cartCount})</span>
      </div>
    </div>
  );
}

export default Navbar;