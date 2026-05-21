import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Routes from "./components/Routes";
import Booking from "./components/Booking";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Header />

      <Home />

      <Routes />

      <Booking />

      <Contact />

      <Footer />
    </div>
  );
}

export default App;