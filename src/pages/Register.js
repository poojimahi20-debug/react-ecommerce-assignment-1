import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", confirm:"" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let err = {};
    if (!form.name) err.name = "Name is required";
    if (!form.email) err.email = "Email is required";
    else if (!form.email.includes("@")) err.email = "Please enter a valid email address.";
    if (!form.phone) err.phone = "Phone is required";
    if (!form.password) err.password = "Password is required";
    else if (form.password.length < 6) err.password = "Password should contain at least 6 characters";
    if (form.confirm !== form.password) err.confirm = "Confirm Password must match Password";
    setErrors(err);
    if (Object.keys(err).length === 0) setSuccess(true);
  };

  if (success) return <h2>Registration successful! Welcome to MyStore.</h2>;

  return (
    <form onSubmit={handleSubmit}>
      <h1>Create Account</h1>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
      {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
      {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} /><br />
      {errors.phone && <p style={{color:"red"}}>{errors.phone}</p>}
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} /><br />
      {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
      <input name="confirm" type="password" placeholder="Confirm Password" value={form.confirm} onChange={handleChange} /><br />
      {errors.confirm && <p style={{color:"red"}}>{errors.confirm}</p>}
      <br />
      <button type="submit">Create Account</button>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}

export default Register;