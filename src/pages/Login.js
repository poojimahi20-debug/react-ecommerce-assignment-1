import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email:"", password:"" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let err = {};
    if (!form.email) err.email = "Email is required";
    else if (!form.email.includes("@")) err.email = "Please enter a valid email address.";
    if (!form.password) err.password = "Password is required";
    else if (form.password.length < 6) err.password = "Password must contain at least 6 characters";
    setErrors(err);
    if (Object.keys(err).length === 0) setSuccess(true);
  };

  if (success) return <h2>Login successful!</h2>;

  return (
    <form onSubmit={handleSubmit}>
      <h1>Welcome Back</h1>
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
      {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} /><br />
      {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
      <br />
      <button type="submit">Login</button>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </form>
  );
}

export default Login;