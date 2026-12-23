import { useParams } from "react-router-dom";
import { useState } from "react";

function ProductDetails({ setCartCount, cartCount }) {
  const { id } = useParams();
  const [qty, setQty] = useState(1);

  const products = [
    { id: 1, name: "Shoes", price: 999, desc: "Chala comfortable shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 2, name: "Bag", price: 1499, desc: "College ki best bag", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400" },
    { id: 3, name: "Watch", price: 1999, desc: "Stylish watch", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
  ];

  const product = products.find((item) => item.id == id);

  if (!product) {
    return <h1>Product Not Found!</h1>
  }

  return (
    <div>
      <img src={product.image} alt={product.name} width="300" />
      <h1>{product.name}</h1>
      <h3>Rs. {product.price}</h3>
      <p>{product.desc}</p>
      <div>
        <button onClick={() => { if(qty > 1) setQty(qty - 1) }}>-</button>
        <span> {qty} </span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>
      <br />
      <button onClick={() => setCartCount(cartCount + qty)}>Add to Cart</button>
    </div>
  );
}

export default ProductDetails;