import React from "react";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Contact Us</h2>

      <p>Email: gobus@gmail.com</p>
      <p>Phone: +91 9876543210</p>
      <p>Location: Coimbatore, Tamil Nadu</p>

      <form>
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea placeholder="Your Message"></textarea>

        <button>Send Message</button>
      </form>

    </section>
  );
}

export default Contact;