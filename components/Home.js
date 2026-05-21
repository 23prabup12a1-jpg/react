import React from "react";

function Home() {
  return (
    <section className="hero" id="home">
      <h2>Welcome to GoBus</h2>

      <p>Travel safely and comfortably</p>

      <button>Book Ticket</button>

      <div className="content">
        <h2>Why Choose Us?</h2>

        <ul>
          <li>Comfortable Seats</li>
          <li>Online Booking</li>
          <li>Affordable Price</li>
          <li>24/7 Customer Support</li>
        </ul>
      </div>
    </section>
  );
}

export default Home;