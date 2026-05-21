import React from "react";

function Routes() {
  return (
    <section className="routes" id="routes">

      <h2>Available Routes</h2>

      <div className="card">
        <h3>Coimbatore → Chennai</h3>
        <p>Departure: 9:00 PM</p>
        <button>View Bus</button>
      </div>

      <div className="card">
        <h3>Salem → Bangalore</h3>
        <p>Departure: 7:30 PM</p>
        <button>View Bus</button>
      </div>

      <div className="card">
        <h3>Madurai → Trichy</h3>
        <p>Departure: 6:00 PM</p>
        <button>View Bus</button>
      </div>

    </section>
  );
}

export default Routes;