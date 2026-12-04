import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errorMessage, formatPrice } from "../api.js";

function Home() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackError, setTrackError] = useState("");
  const [services, setServices] = useState([]);
  const [serviceError, setServiceError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    api
      .get("/services")
      .then((res) => !ignore && setServices(res.data))
      .catch((err) => !ignore && setServiceError(errorMessage(err)));
    return () => { ignore = true; };
  }, []);

  function handleTrack(event) {
    event.preventDefault();
    const value = trackingNumber.trim();
    if (!value) {
      setTrackError("Enter a tracking number to continue.");
      return;
    }
    setTrackError("");
    navigate("/track/" + encodeURIComponent(value));
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="kicker">Door-to-door parcel delivery</p>
            <h1 className="hero-title">A simpler way to send what matters.</h1>
            <p className="hero-text">
              Send parcels domestically or internationally with a base price, a per-kg rate, pickup details, and tracking updates in one place.
            </p>
            <div className="hero-actions">
              <Link to="/book" className="btn">Book a shipment</Link>
              <Link to="/track" className="btn btn-ghost">Track a parcel</Link>
            </div>
          </div>

          <aside className="hero-panel" aria-label="How shipment tracking works">
            <div className="panel-head">
              <div>
                <p>Clear at every step</p>
                <strong>From booking to delivery</strong>
              </div>
              <span className="sample-pill">Status timeline</span>
            </div>
            <div className="panel-route">
              <div className="route-line">
                <div className="route-markers" aria-hidden="true">
                  <span className="route-dot" />
                  <span className="route-connector" />
                  <span className="route-dot" />
                  <span className="route-connector" />
                  <span className="route-dot" />
                </div>
                <div className="route-places">
                  <div><strong>Booking confirmed</strong><small>A tracking number is created</small></div>
                  <div><strong>Parcel in transit</strong><small>Staff add status and location updates</small></div>
                  <div><strong>Delivered</strong><small>Follow the recorded history</small></div>
                </div>
              </div>
            </div>
            <div className="panel-footer">
              <small>Shipment status</small>
              <strong>Updated as your parcel moves</strong>
            </div>
            <Link to="/track" className="inline-link">Open shipment tracking →</Link>
          </aside>
        </div>
      </section>

      <section className="track-band">
        <form className="container track-form" onSubmit={handleTrack}>
          <label htmlFor="home-tracking">Already have a tracking number?</label>
          <div className="track-row">
            <input
              id="home-tracking"
              name="tracking"
              autoComplete="off"
              placeholder="Enter tracking number"
              value={trackingNumber}
              onChange={(event) => { setTrackingNumber(event.target.value); setTrackError(""); }}
              aria-describedby={trackError ? "home-track-error" : "home-track-hint"}
              aria-invalid={Boolean(trackError)}
            />
            <button className="btn" type="submit">Track parcel</button>
          </div>
          {trackError ? <p id="home-track-error" className="notice notice-error" role="alert">{trackError}</p> : <p id="home-track-hint" className="track-hint">Use the number from your booking confirmation.</p>}
        </form>
      </section>

      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="kicker">Delivery options</p>
            <h2>Clear prices for every service.</h2>
          </div>
          <p>Compare each base price, per-kg rate, and estimated delivery time.</p>
        </div>
        {serviceError && <p className="notice notice-error" role="alert">{serviceError}</p>}
        <div className="service-grid">
          {services.map((service) => (
            <article className="service" key={service.id}>
              <span className="service-type">{service.type}</span>
              <h3>{service.name}</h3>
              <p className="service-description">{service.description}</p>
              <p className="service-price">{formatPrice(service.base_price)}</p>
              <p className="muted">Base price + {formatPrice(service.price_per_kg)} per kg</p>
              <p className="muted">{service.delivery_days}</p>
              <Link className="service-link" to={"/book?service=" + service.id}>Choose this service →</Link>
            </article>
          ))}
        </div>
        {!services.length && !serviceError && <p className="muted">Loading delivery options…</p>}
        <Link to="/prices" className="inline-link">Compare all service prices →</Link>
      </section>

      <section className="section section-grey">
        <div className="container">
          <p className="kicker">A straightforward process</p>
          <h2>From your door to theirs.</h2>
          <ol className="steps">
            <li>
              <h3>Book online</h3>
              <p>Choose a service, enter parcel details, and see the weight-based price estimate before confirming.</p>
            </li>
            <li>
              <h3>We pick it up</h3>
              <p>The courier collects your parcel. Payment is made in cash at pickup.</p>
            </li>
            <li>
              <h3>Track each update</h3>
              <p>Use your tracking number to follow the status and recorded location updates.</p>
            </li>
          </ol>
          <div className="section-cta"><Link to="/book" className="btn">Start a booking</Link></div>
        </div>
      </section>
    </>
  );
}

export default Home;
