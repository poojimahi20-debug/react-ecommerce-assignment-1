import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Products from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails setCartCount={setCartCount} cartCount={cartCount} />} />
        <Route path="/cart" element={<h1>Cart Page - Items: {cartCount}</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;