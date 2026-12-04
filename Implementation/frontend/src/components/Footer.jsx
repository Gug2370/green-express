import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-logo">Green Express</p>
          <p>Domestic and international parcel delivery.</p>
          <p>Book online, pay at pickup, and follow status updates.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/track">Track a parcel</Link>
          <Link to="/prices">Service prices</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
      <p className="container footer-note">Green Express shipment and tracking service.</p>
    </footer>
  );
}

export default Footer;
