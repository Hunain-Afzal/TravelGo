
import React, { useState, useEffect } from "react";
import "../Styles/Booking.css";

function Booking() {

  // React Hook: useState
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    travelers: 1
  });

  const [totalPrice, setTotalPrice] = useState(0);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Destination prices
  const destinationPrices = {
    "Hunza Valley": 15000,
    "Skardu": 20000,
    "Swat": 12000,
    "Murree": 10000,
    "Naran Kaghan": 18000
  };

  // React Hook: useEffect
  useEffect(() => {
    const price = destinationPrices[formData.destination] || 0;
    setTotalPrice(price * Number(formData.travelers));
  }, [formData.destination, formData.travelers]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setBookingSuccess(false);
  };

  // Submit booking
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.destination) {
      alert("Please select a destination!");
      return;
    }

    setBookingSuccess(true);
  };

  return (
    <div className="booking-container">

      <div className="booking-header">
        <h1>Book Your Trip</h1>
        <p>Plan your next adventure with TravelGo</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Select Destination</label>
        <select
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          required
        >
          <option value="">Choose Destination</option>
          <option value="Hunza Valley">Hunza Valley</option>
          <option value="Skardu">Skardu</option>
          <option value="Swat">Swat</option>
          <option value="Murree">Murree</option>
          <option value="Naran Kaghan">Naran Kaghan</option>
        </select>

        <label>Travel Date</label>
        <input
          type="date"
          name="travelDate"
          min={new Date().toISOString().split("T")[0]}
          value={formData.travelDate}
          onChange={handleChange}
          required
        />

        <label>Number of Travelers</label>
        <input
          type="number"
          name="travelers"
          min="1"
          max="20"
          value={formData.travelers}
          onChange={handleChange}
          required
        />

        <div className="booking-total">
          <h3>Total Price</h3>
          <h2>Rs. {totalPrice.toLocaleString("en-PK")}</h2>
        </div>

        <button type="submit" className="booking-btn">
          Confirm Booking
        </button>

        {bookingSuccess && (
          <div className="booking-success">
            <h3>Booking Successful!</h3>
            <p>Thank you, {formData.name}!</p>
            <p>Your trip to {formData.destination} has been selected.</p>
            <p>Total: Rs. {totalPrice.toLocaleString("en-PK")}</p>
          </div>
        )}

      </form>
    </div>
  );
}

export default Booking;
