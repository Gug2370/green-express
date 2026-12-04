import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage, formatDate, formatPrice } from "../api.js";

function MyShipments() {
  const [shipments, setShipments] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadShipments() {
    try {
      const response = await api.get("/my-shipments");
      setShipments(response.data);
      setError("");
      return true;
    } catch (err) {
      setError(errorMessage(err));
      return false;
    }
  }

  useEffect(() => { loadShipments(); }, []);

  async function cancelShipment(id) {
    setError("");
    setNotice("");
    try {
      const response = await api.put("/shipments/" + id + "/cancel");
      setNotice(response.data.message);
      await loadShipments();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  const active = shipments.filter((shipment) => !["Delivered", "Cancelled"].includes(shipment.status)).length;
  const delivered = shipments.filter((shipment) => shipment.status === "Delivered").length;

  return (
    <div className="container page">
      <div className="page-intro">
        <p className="kicker">Customer account</p>
        <h1>My shipments.</h1>
        <p className="lead">Review your bookings, status, and tracking numbers.</p>
      </div>
      <div className="stats">
        <div><strong>{shipments.length}</strong> total shipments</div>
        <div><strong>{active}</strong> in progress</div>
        <div><strong>{delivered}</strong> delivered</div>
      </div>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {notice && <p className="notice notice-success" role="status">{notice}</p>}
      {shipments.length === 0 ? (
        <section className="card">
          <h2>No shipments yet</h2>
          <p className="muted">Your bookings will appear here once you create a shipment.</p>
          <Link className="btn" to="/book">Book your first shipment</Link>
        </section>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Tracking</th><th>Route</th><th>Service</th><th>Status</th><th>Price</th><th>Booked</th><th>Actions</th></tr></thead>
            <tbody>
              {shipments.map((shipment) => (
                <tr key={shipment.id}>
                  <td><Link to={"/track/" + shipment.tracking_number}><strong>{shipment.tracking_number}</strong></Link></td>
                  <td>{shipment.from_city} → {shipment.to_city}</td>
                  <td>{shipment.service_name}</td>
                  <td><span className={"status status-" + shipment.status.replaceAll(" ", "-").toLowerCase()}>{shipment.status}</span></td>
                  <td>{formatPrice(shipment.price)}</td>
                  <td>{formatDate(shipment.created_at)}</td>
                  <td>{shipment.status === "Booked" && <button type="button" className="btn btn-small btn-outline" onClick={() => cancelShipment(shipment.id)}>Cancel</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyShipments;
