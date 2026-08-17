import { useState } from "react";
import {
  BedDouble,
  CalendarDays,
  Search,
  UsersRound,
} from "lucide-react";

import "./BookingBar.css";

function BookingBar() {
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: "all",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setBookingData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Availability search:", bookingData);

    alert(
      "Room availability search will be connected to the PHP backend later."
    );
  };

  return (
    <section className="booking-bar-section">
      <form className="booking-bar" onSubmit={handleSubmit}>
        <div className="booking-field">
          <div className="booking-field-icon">
            <CalendarDays size={20} />
          </div>

          <div className="booking-field-content">
            <label htmlFor="checkIn">Check In</label>

            <input
              id="checkIn"
              type="date"
              name="checkIn"
              value={bookingData.checkIn}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="booking-divider" />

        <div className="booking-field">
          <div className="booking-field-icon">
            <CalendarDays size={20} />
          </div>

          <div className="booking-field-content">
            <label htmlFor="checkOut">Check Out</label>

            <input
              id="checkOut"
              type="date"
              name="checkOut"
              value={bookingData.checkOut}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="booking-divider" />

        <div className="booking-field">
          <div className="booking-field-icon">
            <UsersRound size={20} />
          </div>

          <div className="booking-field-content">
            <label htmlFor="guests">Guests</label>

            <select
              id="guests"
              name="guests"
              value={bookingData.guests}
              onChange={handleChange}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6 Guests</option>
            </select>
          </div>
        </div>

        <div className="booking-divider" />

        <div className="booking-field">
          <div className="booking-field-icon">
            <BedDouble size={21} />
          </div>

          <div className="booking-field-content">
            <label htmlFor="roomType">Room Type</label>

            <select
              id="roomType"
              name="roomType"
              value={bookingData.roomType}
              onChange={handleChange}
            >
              <option value="all">All Rooms</option>
              <option value="deluxe">Deluxe Room</option>
              <option value="family">Family Suite</option>
              <option value="honeymoon">Honeymoon Suite</option>
              <option value="villa">Pool Villa</option>
            </select>
          </div>
        </div>

        <button type="submit" className="availability-button">
          <span>Check Availability</span>

          <span className="availability-icon">
            <Search size={20} />
          </span>
        </button>
      </form>
    </section>
  );
}

export default BookingBar;