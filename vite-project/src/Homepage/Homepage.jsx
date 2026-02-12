import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Homepage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ===== FRONT SLIDER IMAGES ===== */
  const frontImages = [
  "/Casagrandfront.jpg",
  "/casagrand2.webp",
  "/casagrand3.webp",
];


  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === frontImages.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  /* ===== PROPERTY DATA ===== */
  const properties = [
    { id: 1, img: "/3bhk1.jpeg", rate: "₹75 Lakh", location: "Chennai" },
    { id: 2, img: "/3bhk2.avif", rate: "₹80 Lakh", location: "Bangalore" },
    { id: 3, img: "/3bhk3.avif", rate: "₹70 Lakh", location: "Coimbatore" },
    { id: 4, img: "/3bhk4.jpeg", rate: "₹85 Lakh", location: "Trichy" },
    { id: 5, img: "/3bhk5.jpeg", rate: "₹78 Lakh", location: "Madurai" },
    { id: 6, img: "/4bhk1.jpeg", rate: "₹82 Lakh", location: "Hyderabad" },
    { id: 7, img: "/4bhk2.jpeg", rate: "₹90 Lakh", location: "Pune" },
    { id: 8, img: "/4bhk3.jpeg", rate: "₹76 Lakh", location: "Bhubaneswar" },
    { id: 9, img: "/4bhk4.jpeg", rate: "₹88 Lakh", location: "Vizag" },
  ];

  const handleAddToCart = (property) => {
    alert(`Added ${property.location} property to cart`);
  };

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <div className="logo">casagrand</div>

        {!sidebarOpen && (
          <ul className="nav-links">
            <li><Link to="/about">About</Link></li>
            <li>Blog</li>
            <li>Channel Partner</li>
            <li>Joint Developments</li>
            <li>Testimonials</li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/booking" className="booking-details-link">Booking details</Link></li>
          </ul>
        )}

        <div className="menu-icon" onClick={() => setSidebarOpen(true)}>
          ☰
        </div>
      </nav>

      {/* ===== SIDEBAR ===== */}
      <div className={`sidebar ${sidebarOpen ? "open" : "close"}`}>
        <span className="close-btn" onClick={() => setSidebarOpen(false)}>✕</span>
        <ul>
          <li>About</li>
          <li>Blog</li>
          <li>Channel Partner</li>
          <li>Joint Developments</li>
          <li>Testimonials</li>
          <li>The Casagrand Standard <span className="new">New</span></li>
          <li>Resale</li>
          <li>Rentals</li>
          <li>Referrals</li>
          <li><Link to="/login">Customer Portal Login</Link></li>
          <li>Customer Queries</li>
          <li>Careers</li>
          <li>Tools</li>
          <li>Contact Us</li>
        </ul>
      </div>

      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}

      {/* ===== FRONT IMAGE SLIDER ===== */}
      <div className="front-slider">
        <img
          src={frontImages[currentImage]}
          alt="casagrand banner"
          className="frontimage"
        />
      </div>

      {/* ===== PROPERTY GALLERY ===== */}
      <div className="gallery-section">
        <h2 className="gallery-title">Properties</h2>

        <div className="gallery">
          {properties.map((property) => (
            <div className="card" key={property.id}>
              <img src={property.img} alt={property.location} />

              <div className="card-info">
                <p className="rate">{property.rate}</p>
                <p className="location">{property.location}</p>

                <button
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(property)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Homepage;
