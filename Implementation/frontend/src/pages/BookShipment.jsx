import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api, { errorMessage, estimatePrice, formatPrice } from "../api.js";

function BookShipment({ user }) {
  const [searchParams] = useSearchParams();
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    service_id: searchParams.get("service") || "",
    weight: "",
    description: "",
    sender_name: user.name,
    sender_phone: user.phone || "",
    from_city: "",
    pickup_address: "",
    receiver_name: "",
    receiver_phone: "",
    to_city: "",
    delivery_address: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    api.get("/services")
      .then((response) => { if (!ignore) setServices(response.data); })
      .catch((err) => { if (!ignore) setError(errorMessage(err)); });
    return () => { ignore = true; };
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  }

  const service = services.find((item) => item.id === Number(form.service_id));
  const price = service ? estimatePrice(service, form.weight) : null;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await api.post("/shipments", form);
      alert(response.data.message + "\nPrice: " + formatPrice(response.data.price) + " (pay the courier at pickup)");
      navigate("/my-shipments");
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className="container page">
      <div className="page-intro">
        <p className="kicker">New booking</p>
        <h1>Book a shipment.</h1>
        <p className="lead">Add parcel, sender, and receiver details. Your price estimate updates with the parcel weight.</p>
      </div>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <form className="book-form" onSubmit={handleSubmit}>
        <fieldset className="card form">
          <legend>Parcel details</legend>
          <label htmlFor="booking-service">Delivery service</label>
          <select id="booking-service" name="service_id" value={form.service_id} onChange={handleChange} required>
            <option value="">Choose a service</option>
            {services.map((item) => <option key={item.id} value={item.id}>{item.name} ({item.delivery_days})</option>)}
          </select>
          <label htmlFor="booking-weight">Weight (kg)</label>
          <input id="booking-weight" name="weight" type="number" step="0.1" min="0.1" max="70" value={form.weight} onChange={handleChange} required />
          <label htmlFor="booking-description">Parcel contents</label>
          <input id="booking-description" name="description" value={form.description} onChange={handleChange} placeholder="For example, books or documents" required />
          <p className="price-preview">Estimated price: <strong>{price === null ? (service ? "enter weight" : "choose a service") : formatPrice(price)}</strong>{service && <span className="muted">{formatPrice(service.base_price)} base + {formatPrice(service.price_per_kg)} per kg</span>}</p>
        </fieldset>

        <fieldset className="card form">
          <legend>Sender and pickup</legend>
          <label htmlFor="sender-name">Sender name</label>
          <input id="sender-name" name="sender_name" autoComplete="name" value={form.sender_name} onChange={handleChange} required />
          <label htmlFor="sender-phone">Sender phone</label>
          <input id="sender-phone" name="sender_phone" type="tel" autoComplete="tel" value={form.sender_phone} onChange={handleChange} required />
          <label htmlFor="sender-city">Pickup city</label>
          <input id="sender-city" name="from_city" value={form.from_city} onChange={handleChange} required />
          <label htmlFor="pickup-address">Pickup address</label>
          <input id="pickup-address" name="pickup_address" value={form.pickup_address} onChange={handleChange} required />
        </fieldset>

        <fieldset className="card form">
          <legend>Receiver and delivery</legend>
          <label htmlFor="receiver-name">Receiver name</label>
          <input id="receiver-name" name="receiver_name" value={form.receiver_name} onChange={handleChange} required />
          <label htmlFor="receiver-phone">Receiver phone</label>
          <input id="receiver-phone" name="receiver_phone" type="tel" value={form.receiver_phone} onChange={handleChange} required />
          <label htmlFor="receiver-city">Delivery city</label>
          <input id="receiver-city" name="to_city" value={form.to_city} onChange={handleChange} required />
          <label htmlFor="delivery-address">Delivery address</label>
          <input id="delivery-address" name="delivery_address" value={form.delivery_address} onChange={handleChange} required />
        </fieldset>

        <div className="section-cta"><button className="btn btn-big" type="submit">Confirm booking</button></div>
      </form>
    </div>
  );
}

export default BookShipment;
