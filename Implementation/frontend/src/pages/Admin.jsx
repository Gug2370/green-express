import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage, formatDate, formatPrice } from "../api.js";

const STATUSES = ["Booked", "Picked up", "In transit", "Out for delivery", "Delivered", "Cancelled"];

function ShipmentRow({ shipment, onUpdated }) {
  const [status, setStatus] = useState(shipment.status);
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  async function updateStatus() {
    if (!location.trim()) {
      setError("Enter the parcel's current location.");
      return;
    }
    setError("");
    try {
      const response = await api.put("/admin/shipments/" + shipment.id + "/status", { status, location });
      setLocation("");
      onUpdated(response.data.message);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <tr>
      <td><Link to={"/track/" + shipment.tracking_number}>{shipment.tracking_number}</Link></td>
      <td>{shipment.customer_name}</td>
      <td>{shipment.from_city} to {shipment.to_city}</td>
      <td>{shipment.service_name}</td>
      <td>{formatPrice(shipment.price)}</td>
      <td><span className={"status status-" + shipment.status.replaceAll(" ", "-").toLowerCase()}>{shipment.status}</span></td>
      <td>
        <div className="update-form">
          <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label={"New status for " + shipment.tracking_number}>
            {STATUSES.map((item) => <option key={item}>{item}</option>)}
          </select>
          <input value={location} onChange={(event) => { setLocation(event.target.value); setError(""); }} aria-label={"Location for " + shipment.tracking_number} placeholder="Current location" />
          <button type="button" className="btn btn-small" onClick={updateStatus}>Save update</button>
          {error && <span className="error" role="alert">{error}</span>}
        </div>
      </td>
    </tr>
  );
}

function Admin() {
  const [shipments, setShipments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadData(message = "") {
    setError("");
    setNotice(message);
    try {
      const [shipmentResponse, messageResponse] = await Promise.all([
        api.get("/admin/shipments"),
        api.get("/admin/messages"),
      ]);
      setShipments(shipmentResponse.data);
      setMessages(messageResponse.data);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  useEffect(() => { loadData(); }, []);

  return (
    <div className="container page">
      <div className="page-intro">
        <p className="kicker">Operations</p>
        <h1>Admin panel.</h1>
        <p className="lead">Review shipment activity, record status and location updates, and read contact messages.</p>
      </div>

      <div className="stats">
        <div><strong>{shipments.length}</strong> total shipments</div>
        <div><strong>{shipments.filter((shipment) => shipment.status === "Delivered").length}</strong> delivered</div>
        <div><strong>{messages.length}</strong> contact messages</div>
      </div>

      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {notice && <p className="notice notice-success" role="status">{notice}</p>}
      <div className="section-heading">
        <h2>All shipments</h2>
        <button type="button" className="btn btn-small btn-outline" onClick={() => loadData()}>Refresh</button>
      </div>
      <div className="table-scroll">
        <table className="table">
          <thead><tr><th>Tracking number</th><th>Customer</th><th>Route</th><th>Service</th><th>Price</th><th>Status</th><th>Record an update</th></tr></thead>
          <tbody>
            {shipments.map((shipment) => (
              <ShipmentRow key={shipment.id} shipment={shipment} onUpdated={(message) => loadData(message)} />
            ))}
          </tbody>
        </table>
      </div>
      {!shipments.length && !error && <p className="muted">No shipments have been booked yet.</p>}

      <h2>Contact messages</h2>
      {messages.length ? messages.map((message) => (
        <article className="card message" key={message.id}>
          <p><strong>{message.name}</strong> · {message.email} <span className="muted">{formatDate(message.created_at)}</span></p>
          <p>{message.message}</p>
        </article>
      )) : <p className="muted">No contact messages yet.</p>}
    </div>
  );
}

export default Admin;
