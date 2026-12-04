import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../api.js";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    try {
      const response = await api.post("/contact", form);
      setSuccess(response.data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="container page">
      <div className="page-intro">
        <p className="kicker">Contact Green Express</p>
        <h1>How can we help?</h1>
        <p className="lead">Send a question about a service, booking, or shipment. Your message will be available to the admin team.</p>
      </div>
      <div className="two-columns">
        <form className="card form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" value={form.name} onChange={handleChange} autoComplete="name" required />
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={handleChange} required />
          {error && <p className="notice notice-error" role="alert">{error}</p>}
          {success && <p className="notice notice-success" role="status">{success}</p>}
          <button className="btn" type="submit">Send message</button>
        </form>
        <aside className="contact-panel">
          <p className="kicker">What happens next</p>
          <h2>Your note goes to the team.</h2>
          <p>The contact form records your message so an administrator can review it from the Green Express admin page.</p>
          <p>For a parcel already in the system, include its tracking number so the team can identify the shipment.</p>
          <Link to="/track" className="inline-link">Go to shipment tracking →</Link>
        </aside>
      </div>
    </div>
  );
}

export default Contact;
