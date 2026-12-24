
import React, { useState, useEffect } from "react";
import "../Styles/Booking.css";

function BookingHistory() {
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const savedBooking = localStorage.getItem("travelGoBooking");

    if (savedBooking) {
      setBooking(JSON.parse(savedBooking));
    }
  }, []);

  return (
    <div className="booking-container">
      <div className="booking-header">
        <h1>My Booking</h1>
        <p>View your travel booking details</p>
      </div>

      <div className="booking-form">
        {booking ? (
          <>
            <h2>Booking Details</h2>
            <p><strong>Name:</strong> {booking.name}</p>
            <p><strong>Email:</strong> {booking.email}</p>
            <p><strong>Destination:</strong> {booking.destination}</p>
            <p><strong>Travel Date:</strong> {booking.travelDate}</p>
            <p><strong>Travelers:</strong> {booking.travelers}</p>
            <p><strong>Total Price:</strong> Rs. {Number(booking.totalPrice).toLocaleString("en-PK")}</p>
            <p><strong>Booked On:</strong> {booking.bookingDate}</p>

            <button
              className="booking-btn"
              onClick={() => {
                localStorage.removeItem("travelGoBooking");
                setBooking(null);
              }}
            >
              Cancel Booking
            </button>
          </>
        ) : (
          <h3>No Booking Found</h3>
        )}
      </div>
    </div>
  );
}

export default BookingHistory;
