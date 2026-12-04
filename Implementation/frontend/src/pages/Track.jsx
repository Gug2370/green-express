import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { errorMessage, formatDate } from "../api.js";

const STEPS = ["Booked", "Picked up", "In transit", "Out for delivery", "Delivered"];

function Track() {
  const { number } = useParams();
  const [input, setInput] = useState(number || "");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setInput(number || "");
    setError("");
    if (!number) {
      setShipment(null);
      setLoading(false);
      return undefined;
    }

    let ignore = false;
    setShipment(null);
    setLoading(true);
    api
      .get("/track/" + encodeURIComponent(number))
      .then((res) => { if (!ignore) setShipment(res.data); })
      .catch((err) => { if (!ignore) setError(errorMessage(err)); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [number]);

  function handleSubmit(event) {
    event.preventDefault();
    const value = input.trim();
    if (!value) {
      setError("Enter a tracking number to continue.");
      return;
    }
    setError("");
    navigate("/track/" + encodeURIComponent(value));
  }

  const currentStep = shipment ? STEPS.indexOf(shipment.status) : -1;
  const statusClass = shipment ? "status-" + shipment.status.replaceAll(" ", "-").toLowerCase() : "";

  return (
    <div className="container page">
      <div className="page-intro">
        <p className="kicker">Shipment tracking</p>
        <h1>Follow your parcel.</h1>
        <p className="lead">Enter the tracking number from your booking to see its current status and recorded updates.</p>
      </div>
      <form className="card form" onSubmit={handleSubmit}>
        <label htmlFor="tracking-number">Tracking number</label>
        <div className="track-row">
          <input id="tracking-number" value={input} onChange={(event) => { setInput(event.target.value); setError(""); }} placeholder="For example, GE12345678" autoComplete="off" />
          <button className="btn" type="submit">Find shipment</button>
        </div>
      </form>

      {loading && <p className="notice" role="status">Looking up shipment…</p>}
      {error && <p className="notice notice-error" role="alert">{error}</p>}

      {shipment && (
        <section className="card tracking-card" aria-live="polite">
          <div className="track-head">
            <div>
              <p className="kicker">Tracking result</p>
              <h2 className="tracking-number">{shipment.tracking_number}</h2>
              <p>{shipment.from_city} to {shipment.to_city}</p>
            </div>
            <span className={"status " + statusClass}>{shipment.status}</span>
          </div>
          <p className="muted">
            {shipment.service_name} · {shipment.delivery_days} · Booked {formatDate(shipment.created_at)}
          </p>

          {shipment.status === "Cancelled" ? (
            <p className="cancelled-text">This shipment was cancelled.</p>
          ) : (
            <ol className="progress" aria-label="Shipment progress">
              {STEPS.map((step, index) => (
                <li key={step} className={index <= currentStep ? "done" : ""}>{step}</li>
              ))}
            </ol>
          )}

          <h3>Tracking history</h3>
          {shipment.history.length ? (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Date and time</th><th>Status</th><th>Location</th></tr></thead>
                <tbody>
                  {shipment.history.map((item, index) => (
                    <tr key={index}>
                      <td>{formatDate(item.created_at)}</td>
                      <td>{item.status}</td>
                      <td>{item.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="muted">No tracking updates have been recorded yet.</p>}
        </section>
      )}
    </div>
  );
}

export default Track;
