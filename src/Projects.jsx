import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { PROJECTS } from "./projectsData";
import "./Projects.css";

const FILTERS = ["All", "Web Development", "App Development"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [showNoMore, setShowNoMore] = useState(false);

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(filter));

  return (
    <div className="projects-page">
      <Header active="Projects" />

      <section className="projects">
        <div className="container">
          <div className="projects__heading">
            <h1 className="projects__title">Projects</h1>
            <span className="projects__rule" />
          </div>

          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={
                  f === filter ? "filter-tab filter-tab--active" : "filter-tab"
                }
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visible.map((p) => (
              <article className="project-card" key={p.id}>
                <div className="project-card__media">{p.media}</div>
                <div className="project-card__info">
                  <h3>{p.title}</h3>
                  <div className="project-card__tags">
                    {p.tags.map((t) => (
                      <span className="project-card__tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <p>{p.desc}</p>
                  <div className="project-card__actions">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn"
                    >
                      View Github
                    </a>
                    <Link to={`/projects/${p.id}`} className="project-link">
                      View project &#8599;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="projects__more">
            {showNoMore ? (
              <p className="projects__more-text">No more projects available.</p>
            ) : (
              <button
                className="projects__more-btn"
                onClick={() => setShowNoMore(true)}
              >
                View More Projects
              </button>
            )}
          </div>
        </div>
      </section >

      <Footer />
    </div >
  );
}