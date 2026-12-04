import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api, { errorMessage } from "../api.js";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      await api.post("/register", form);
      navigate("/login", { state: { registered: true, from: location.state?.from } });
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="container page small-page">
      <div className="page-intro">
        <p className="kicker">Get started</p>
        <h1>Create your account.</h1>
        <p className="lead">Book parcels and manage your shipment history in one place.</p>
      </div>
      <form className="auth-card form" onSubmit={handleSubmit}>
        <label htmlFor="register-name">Full name</label>
        <input id="register-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
        <label htmlFor="register-email">Email</label>
        <input id="register-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
        <label htmlFor="register-phone">Phone</label>
        <input id="register-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} />
        <label htmlFor="register-password">Password</label>
        <input id="register-password" name="password" type="password" autoComplete="new-password" minLength="6" value={form.password} onChange={handleChange} required />
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <button className="btn" type="submit">Create account</button>
        <p>Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}

export default Register;
