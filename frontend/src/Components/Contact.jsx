import React, { useState } from "react";
import "./Contact.css";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-wrapper">

      {/* HEADER SECTION */}
      <section className="contact-hero">
        <h1>Contact <span>EcoGrow</span></h1>
        <p>Have questions? We're here to help you grow!</p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-main">
        
        {/* LEFT INFORMATION BOX */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            We love hearing from plant lovers! Whether you're a beginner or an expert,
            feel free to reach out for guidance, product support, or general inquiries.
          </p>

          <div className="info-line">
            <span>📍</span> EcoGrow Office, Green Street, India
          </div>
          <div className="info-line">
            <span>📞</span> +91 9876543210
          </div>
          <div className="info-line">
            <span>📧</span> support@ecogrow.com
          </div>
        </div>

        {/* CONTACT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="contact-btn">Send Message</button>
        </form>

      </section>

    </div>
  );
};

export default ContactPage;
