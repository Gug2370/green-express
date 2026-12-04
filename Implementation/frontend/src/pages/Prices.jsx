import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage, formatPrice } from "../api.js";

function Prices() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    api.get("/services")
      .then((res) => { if (!ignore) setServices(res.data); })
      .catch((err) => { if (!ignore) setError(errorMessage(err)); });
    return () => { ignore = true; };
  }, []);

  return (
    <div className="container page">
      <div className="page-intro">
        <p className="kicker">Services and prices</p>
        <h1>Know the price before you book.</h1>
        <p className="lead">Each service has a base price plus a per-kg rate. The total depends on parcel weight.</p>
      </div>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <div className="service-grid">
        {services.map((service) => (
          <article className="service" key={service.id}>
            <span className="service-type">{service.type}</span>
            <h2>{service.name}</h2>
            <p className="service-description">{service.description}</p>
            <p className="service-price">{formatPrice(service.base_price)}</p>
            <p className="muted">Base price + {formatPrice(service.price_per_kg)} per kg</p>
            <p className="muted">Estimated delivery: {service.delivery_days}</p>
            <Link className="btn" to={"/book?service=" + service.id}>Book this service</Link>
          </article>
        ))}
      </div>
      {!services.length && !error && <p className="muted">Loading service prices…</p>}
      <p className="muted">Payment is made in cash when the courier picks up your parcel.</p>
    </div>
  );
}

export default Prices;
