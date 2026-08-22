import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./App.css";
import PROFILE_PIC from "./assets/profile_pic.jpeg";
import CV_IMAGE from "./assets/Raja_Danish_CV_r.jpg";
import CV_PDF from "./assets/Raja_Danish_CV_r.pdf";
import { PROJECTS as projects } from "./projectsData";

/* ---------- Small inline icon components (no external deps) ---------- */
const IconMonitor = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="2" y="4" width="20" height="13" rx="1.5" />
    <path d="M8 21h8M12 17v4" strokeLinecap="round" />
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <path d="M10 18h4" strokeLinecap="round" />
  </svg>
);
const IconServer = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="3" width="18" height="7" rx="1.5" />
    <rect x="3" y="14" width="18" height="7" rx="1.5" />
    <circle cx="7" cy="6.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="7" cy="17.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const IconFullStack = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
    <circle cx="19" cy="18" r="2" />
  </svg>
);
const IconGraphics = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5S14.5 12 16 12h1a4 4 0 0 0 4-4" />
    <circle cx="8.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const skills = [
  "HTML5",
  "CSS",
  "Javascript",
  "React",
  "Node.js",
  "Exprerss.js",
  "MongoDB",
  "PostGre",
  "Git",
  "Github",
];

const WHATSAPP_NUMBER = "923060001148"; // no + or leading zeros, country code first

export default function Home() {
  const [showResume, setShowResume] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();

    const message = `New Contact Form Submission%0A%0A*Name:* ${encodeURIComponent(
      contactForm.name
    )}%0A*Email:* ${encodeURIComponent(
      contactForm.email
    )}%0A*Message:* ${encodeURIComponent(contactForm.message)}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    window.open(whatsappUrl, "_blank");

    setContactForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page">
      <Header active="Home" />

      {/* ---------- Hero ---------- */}
      <section className="hero" id="home">
        <div className="container hero__inner">
          <div className="hero__text">
            <h1 className="hero__hello">
              Hello<span className="dot">.</span>
            </h1>
            <p className="hero__intro">
              <span className="hero__rule" /> I'm Raja Danish
            </p>
            <h2 className="hero__title">Software Developer</h2>
            <div className="hero__cta">
              <Link to="/contacts" className="btn btn--primary">
                Got a project?
              </Link>
              <button
                className="btn btn--outline"
                onClick={() => setShowResume(true)}
              >
                My resume
              </button>
            </div>
          </div>

          <div className="hero__media">
            <span className="hero__arrow hero__arrow--left">&lt;</span>
            <div className="hero__ring">
              <img
                src={PROFILE_PIC}
                alt="Portrait of Raja Danish"
                className="hero__photo"
              />
            </div>
            <span className="hero__arrow hero__arrow--right">&gt;</span>
          </div>
        </div>

        <div className="marquee">
          <div className="marquee__track">
            {[...skills, ...skills].map((s, i) => (
              <span className="marquee__item" key={i}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="about" id="about">
        <div className="container about__inner">
          <div>
            <p className="about__eyebrow">What I do</p>
            <ul className="about__services">
              <li>
                <span className="about__icon">
                  <IconMonitor />
                </span>
                Website Development
              </li>
              <li>
                <span className="about__icon">
                  <IconPhone />
                </span>
                App Development
              </li>
              <li>
                <span className="about__icon">
                  <IconServer />
                </span>
                Model Training
              </li>
              <li>
                <span className="about__icon">
                  <IconFullStack />
                </span>
                Full Stack Developing
              </li>
              <li>
                <span className="about__icon">
                  <IconGraphics />
                </span>
                Graphics Designing
              </li>
            </ul>
          </div>

          <div className="about__content">
            <h2 className="section-title">About me</h2>
            <p className="about__text">
              I am a Software Engineer and Full-Stack Developer passionate about building modern Software applications and AI-driven solutions. As a graduate in Software Engineering, I have gained hands-on experience in designing and developing responsive web applications using modern technologies such as React.js, Node.js, Express.js, and MongoDB. I am passionate about writing clean, maintainable code and solving real-world problems through technology. My interests also include Artificial Intelligence and machine learning, and I enjoy exploring innovative solutions that combine intelligent systems with modern software development.
            </p>

            <div className="stats">
              <div className="stat">
                <span className="stat__num">
                  3<span className="accent">+</span>
                </span>
                <span className="stat__label">Completed Projects</span>
              </div>
              <div className="stat">
                <span className="stat__num">
                  95<span className="accent">%</span>
                </span>
                <span className="stat__label">Client satisfaction</span>
              </div>
              <div className="stat">
                <span className="stat__num">
                  2<span className="accent">+</span>
                </span>
                <span className="stat__label">Years of experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section className="projects" id="projects">
        <div className="container">
          <div className="projects__heading">
            <h2 className="section-title section-title--center">Projects</h2>
            <span className="section-rule" />
          </div>

          {projects.map((p) => (
            <div
              className={`project-row ${p.mediaSide === "left" ? "project-row--reverse" : ""}`}
              key={p.id}
            >
              <div className="project-media">{p.media}</div>
              <div className="project-info">
                <h3>{p.title}</h3>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <p>{p.desc}</p>
                <div className="project-actions">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    View Github
                  </a>
                  <Link to={`/projects/${p.id}`} className="link-arrow">
                    View project ↗
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section >

      {/* ---------- Contact ---------- */}
      < section className="contact" id="contact" >
        <div className="container">
          <p className="contact__eyebrow">
            <span className="hero__rule" /> Contacts
          </p>
          <div className="contact__inner">
            <h2 className="contact__title">
              Have a project?
              <br />
              Let's talk!
            </h2>

            <form className="contact__form" onSubmit={handleContactSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  required
                />
              </label>
              <label>
                Message
                <input
                  type="text"
                  name="message"
                  value={contactForm.message}
                  onChange={handleContactChange}
                  required
                />
              </label>
              <button type="submit" className="btn btn--primary">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section >

      <Footer />

      {/* ---------- Resume Modal ---------- */}
      {
        showResume && (
          <div className="modal-overlay" onClick={() => setShowResume(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => setShowResume(false)}
                aria-label="Close"
              >
                &times;
              </button>

              <img
                src={CV_IMAGE}
                alt="Jensen Omega's Resume"
                className="modal-image"
              />

              <div className="modal-actions">
                <a href={CV_PDF} download="Danish_CV.pdf" className="btn btn--primary">
                  Download
                </a>
                <button className="btn btn--outline" onClick={() => setShowResume(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
}