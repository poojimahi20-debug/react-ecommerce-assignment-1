import { Link } from "react-router-dom";
import { useState } from "react";

function Products() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Shoes", price: 999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" },
    { id: 2, name: "Bag", price: 1499, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300" },
    { id: 3, name: "Watch", price: 1999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
  ];

  const filtered = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Products</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "300px", marginBottom: "20px" }}
      />
      <div style={{ display: "flex", gap: "20px" }}>
        {filtered.map((item) => (
          <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
            <img src={item.image} alt={item.name} width="200" />
            <h3>{item.name} - Rs.{item.price}</h3>
            <Link to={`/products/${item.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <h3>No Products Found!</h3>}
    </div>
  );
}

export default Products;