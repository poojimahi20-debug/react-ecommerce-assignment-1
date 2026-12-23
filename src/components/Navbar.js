import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <div>
      <Link to="/">Home</Link> | <Link to="/cart">Cart - {cartCount}</Link>
    </div>
  );
}

export default Navbar;