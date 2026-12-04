import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Track from "./pages/Track.jsx";
import Prices from "./pages/Prices.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import MyShipments from "./pages/MyShipments.jsx";
import BookShipment from "./pages/BookShipment.jsx";
import Admin from "./pages/Admin.jsx";

function ProtectedRoute({ user, role, children }) {
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (role && user.role !== role) return <Navigate to="/my-shipments" replace />;
  return children;
}

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <BrowserRouter>
      <Navbar user={user} logout={logout} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/track" element={<Track />} />
          <Route path="/track/:number" element={<Track />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-shipments" element={<ProtectedRoute user={user}><MyShipments /></ProtectedRoute>} />
          <Route path="/book" element={<ProtectedRoute user={user}><BookShipment user={user} /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute user={user} role="admin"><Admin /></ProtectedRoute>} />
          <Route path="*" element={<div className="container page"><h1>Page not found</h1></div>} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
