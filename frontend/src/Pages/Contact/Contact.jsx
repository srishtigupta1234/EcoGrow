import { useState, useEffect } from "react";
import "./Contact.css";
import { useDispatch, useSelector } from "react-redux";
import { sendSupportMessage } from "../../State/Customer/Action";
import toast from "react-hot-toast";

const ContactPage = () => {
  const dispatch = useDispatch();

  const { loading, message, error } = useSelector((state) => state.customer);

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
    dispatch(sendSupportMessage(form));
  };

  useEffect(() => {
    console.log("MESSAGE:", message);
    console.log("ERROR:", error);

    if (message) {
      toast.success(message);

      setForm({ name: "", email: "", message: "" });

      dispatch({ type: "CLEAR_SUPPORT_MESSAGE" });
    }

    if (error) {
      toast.error(error);

      dispatch({ type: "CLEAR_SUPPORT_ERROR" });
    }
  }, [message, error, dispatch]);
  return (
    <div className="contact-wrapper">
      {/* HEADER */}
      <section className="contact-hero">
        <h1>
          Contact <span>EcoGrow</span>
        </h1>
        <p>Have questions? We're here to help you grow!</p>
      </section>

      {/* MAIN */}
      <section className="contact-main">
        {/* INFO */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            We love hearing from plant lovers! Whether you're a beginner or an
            expert, feel free to reach out.
          </p>

          <div className="info-line">
            📍 EcoGrow Office, Green Street, India
          </div>
          <div className="info-line">📞 +91 9876543210</div>
          <div className="info-line">📧 support@ecogrow.com</div>
        </div>

        {/* FORM */}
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
          />

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>
    </div>
  );
};

export default ContactPage;
