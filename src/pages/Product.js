import { Link } from "react-router-dom";

function Products() {
  const products = [
    { id: 1, name: "Shoes", price: 999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" },
    { id: 2, name: "Bag", price: 1499, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300" },
    { id: 3, name: "Watch", price: 1999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
  ];

  return (
    <div>
      <h1>Products</h1>
      {products.map((item) => (
        <div key={item.id}>
          <img src={item.image} alt={item.name} width="200" />
          <h3>{item.name} - Rs.{item.price}</h3>
          <Link to={`/products/${item.id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Products;