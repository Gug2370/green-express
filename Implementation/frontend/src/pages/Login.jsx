import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api, { errorMessage } from "../api.js";

function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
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
      const response = await api.post("/login", form);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setUser(response.data.user);

      const requestedPath = location.state?.from?.pathname;
      const requestedSearch = location.state?.from?.search || "";
      const requestedHash = location.state?.from?.hash || "";
      const allowedCustomerPath = ["/book", "/my-shipments"].includes(requestedPath);
      const destination = response.data.user.role === "admin"
        ? (requestedPath ? requestedPath + requestedSearch + requestedHash : "/admin")
        : (allowedCustomerPath ? requestedPath + requestedSearch + requestedHash : "/my-shipments");
      navigate(destination, { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="container page small-page">
      <div className="page-intro">
        <p className="kicker">Welcome back</p>
        <h1>Log in to your account.</h1>
        <p className="lead">Manage your shipments and keep up with delivery updates.</p>
      </div>
      {location.state?.registered && <p className="notice notice-success" role="status">Account created. You can log in now.</p>}
      <form className="auth-card form" onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input id="login-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={handleChange} required />
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <button className="btn" type="submit">Log in</button>
        <p>New to Green Express? <Link to="/register" state={location.state}>Create an account</Link></p>
      </form>
    </div>
  );
}

export default Login;
