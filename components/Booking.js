import React from "react";

function Booking() {
  return (
    <section className="booking" id="booking">

      <h2>Book Your Ticket</h2>

      <form>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>From</label>
        <input type="text" placeholder="Starting place" />

        <label>To</label>
        <input type="text" placeholder="Destination" />

        <label>Date</label>
        <input type="date" />

        <label>Seats</label>
        <input type="number" />

        <button type="submit">Confirm Booking</button>
      </form>

    </section>
  );
}

export default Booking;