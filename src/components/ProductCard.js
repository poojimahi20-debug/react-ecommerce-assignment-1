function ProductCard({ product, onAddToCart }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", width: "200px", textAlign: "center" }}>
      <img src={product.image} alt={product.name} width="150" />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>₹{product.price}</p>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;