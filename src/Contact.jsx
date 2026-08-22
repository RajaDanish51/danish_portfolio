import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./Contact.css";

const WHATSAPP_NUMBER = "923060001148"; // no + or leading zeros, country code first
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const CONTACT_INFO = [
  {
    label: "rajadaanish9@gmail.com",
    href: "mailto:rajadaanish9@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    label: "+92 306 0001148",
    href: WHATSAPP_URL,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
      </svg>
    ),
  },
  {
    label: "Attock, Pakistan",
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 21s7-6.1 7-11a7 7 0 0 0-14 0c0 4.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.4" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `New Contact Form Submission%0A%0A*Name:* ${encodeURIComponent(
      form.name
    )}%0A*Email:* ${encodeURIComponent(
      form.email
    )}%0A*Message:* ${encodeURIComponent(form.message)}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    window.open(whatsappUrl, "_blank");

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-shell">
      <Header active="Contacts" />

      <section className="contact-page">
        <div className="container">
          <p className="contact-eyebrow">
            <span className="contact-eyebrow__rule" /> Contacts
          </p>

          <div className="contact-page__grid">
            <div>
              <h1 className="contact-page__title">
                Have a project?
                <br />
                Let&rsquo;s talk!
              </h1>
              <p className="contact-page__text">
                I&rsquo;m currently available for freelance work. If you have
                a project in mind or just want to say hi, my inbox is always
                open.
              </p>

              <ul className="contact-page__info">
                {CONTACT_INFO.map((item) => (
                  <li key={item.label}>
                    <span className="contact-page__icon">{item.icon}</span>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <form className="contact-page__form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />
              <button type="submit" className="contact-page__submit">
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}