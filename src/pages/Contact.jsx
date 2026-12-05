import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo only: there is no backend. Wire this to your own endpoint.
    setSent(true);
    setForm(EMPTY);
  };

  return (
    <section className="panel">
      <h1>Contact</h1>
      <p>Questions or feedback? Send a note below.</p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows="6"
            required
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn">Send message</button>

        {sent && (
          <p role="status" className="status status--ok">
            Thanks. Your message was recorded (demo form, nothing was sent).
          </p>
        )}
      </form>
    </section>
  );
}
