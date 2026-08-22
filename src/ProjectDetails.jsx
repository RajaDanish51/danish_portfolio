import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { PROJECTS } from "./projectsData";
import "./ProjectDetails.css";

const WHATSAPP_NUMBER = "923060001148"; // no + or leading zeros, country code first

export default function ProjectDetails() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);
  const [showAppModal, setShowAppModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  // active="Projects" is set manually (not derived from the URL) so the
  // nav keeps highlighting "Projects" even on a project's own detail page.
  if (!project) {
    return (
      <div className="project-detail-page">
        <Header active="Projects" />
        <section className="project-detail-notfound">
          <div className="container">
            <h1>Project not found</h1>
            <p>The project you're looking for doesn't exist or may have moved.</p>
            <Link to="/projects" className="btn btn--primary">
              Back to Projects
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const handleLiveClick = (e) => {
    if (project.isApp) {
      e.preventDefault();
      setShowAppModal(true);
    }
  };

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
    <div className="project-detail-page">
      <Header active="Projects" />

      <section className="project-detail">
        <div className="container">
          <Link to="/projects" className="project-detail__back">
            &larr; Back to Projects
          </Link>

          {/* ---- Hero: title/tags + big preview ---- */}
          <div className="project-detail__hero">
            <div className="project-detail__hero-copy">
              <h1 className="project-detail__title">{project.title}</h1>
              <div className="project-detail__tags">
                {project.tags.map((t) => (
                  <span className="project-detail__tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-detail__preview">
              {project.heroPreview || project.media}
            </div>
          </div>

          {/* ---- About The Project ---- */}
          <div className="project-detail__row">
            <h2 className="project-detail__heading">About The Project</h2>
          </div>
          <div className="project-detail__about">
            <div className="project-detail__about-text">
              {(project.aboutParagraphs || [project.desc]).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {project.aboutIcon && (
              <div className="project-detail__about-icon">{project.aboutIcon}</div>
            )}
          </div>

          {/* ---- Technologies Used ---- */}
          {project.techStack && (
            <>
              <div className="project-detail__row">
                <h2 className="project-detail__heading">Technologies Used</h2>
              </div>
              <div className="project-detail__tags project-detail__tags--tech">
                {project.techStack.map((t) => (
                  <span className="project-detail__tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}

          {/* ---- Key Features ---- */}
          {project.keyFeatures && (
            <>
              <div className="project-detail__row">
                <h2 className="project-detail__heading">Key Features</h2>
              </div>
              <div className="project-detail__features">
                {project.keyFeatures.map((f) => (
                  <div className="feature-card" key={f.title}>
                    <span className="feature-card__icon">{f.icon}</span>
                    <div className="feature-card__title">{f.title}</div>
                    <p className="feature-card__text">{f.text}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ---- Project Screenshots ---- */}
          {project.screenshots && (
            <>
              <div className="project-detail__row">
                <h2 className="project-detail__heading">Project Screenshots</h2>
              </div>
              <div className="project-detail__screenshots">
                {project.screenshots.map((s) => (
                  <div className="project-detail__screenshot" key={s.label}>
                    {s.preview}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ---- Actions ---- */}
          <div className="project-detail__actions">
            <a
              href={project.isApp ? undefined : project.live}
              target={project.isApp ? undefined : "_blank"}
              rel={project.isApp ? undefined : "noopener noreferrer"}
              onClick={handleLiveClick}
              className="btn btn--primary project-detail__action-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
              </svg>
              View Live Project
              <span aria-hidden="true">&#8594;</span>
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline project-detail__action-btn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .3a12 12 0 00-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.09-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0012 .3z" />
              </svg>
              GitHub Repository
              <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </div>
      </section >

      {/* ---- Contact CTA (same as the homepage's contact section) ---- */}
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

      {/* ---- App-only info modal ---- */}
      {
        showAppModal && (
          <div className="modal-overlay" onClick={() => setShowAppModal(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => setShowAppModal(false)}
                aria-label="Close"
              >
                &times;
              </button>
              <h3 className="modal-title">This is an App</h3>
              <p className="modal-text">
                This project is a standalone application (not a public website), so it
                can't be opened as a live link. Check out the GitHub repository or the
                screenshots above to see it in action.
              </p>
              <button
                className="btn btn--primary"
                onClick={() => setShowAppModal(false)}
              >
                Got it
              </button>
            </div>
          </div>
        )
      }
    </div >
  );
}