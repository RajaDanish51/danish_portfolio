import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./About.css";
import ProfilePhoto from "./assets/profile_pic.jpeg";

const SERVICES = [
  {
    title: "Website Development",
    text: "Building responsive and modern websites with clean code and great performance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
        <path d="M7 9l-2 2 2 2M17 9l2 2-2 2" />
      </svg>
    ),
  },
  {
    title: "App Development",
    text: "Creating user-friendly and scalable applications for web and mobile.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    title: "Model Training",
    text: "Reliable and secure hosting solutions to keep your website live 24/7.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <circle cx="7" cy="7" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="7" cy="17" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Full Stack Developing",
    text: "Building complete end-to-end applications, from database and API design to polished front-end interfaces.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
        <circle cx="19" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "Graphics Designing",
    text: "Designing clean, modern visuals — from UI mockups to branding assets and marketing graphics.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-.5-1.5-.5-2.5S14.5 12 16 12h1a4 4 0 0 0 4-4" />
        <circle cx="8.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const TECHNICAL_SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "Git",
  "GitHub",
  "MongoDB",
  "SQL",
  "Tailwind CSS",
  "Bootstrap",
  "Figma",
  "VS Code",
];

const NON_TECHNICAL_SKILLS = [
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Time Management",
  "Leadership",
  "Adaptability",
  "Critical Thinking",
];

const IconGraduationCap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 9l10-5 10 5-10 5-10-5Z" />
    <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    <path d="M22 9v6" strokeLinecap="round" />
  </svg>
);

const IconSchool = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 21h18" strokeLinecap="round" />
    <path d="M5 21V9l7-5 7 5v12" />
    <path d="M9 21v-6h6v6" />
    <path d="M9 9h.01M15 9h.01M12 9h.01M9 13h.01M15 13h.01M12 13h.01" strokeLinecap="round" />
  </svg>
);

const IconBriefcase = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M3 12h18" />
  </svg>
);

const IconBuilding = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="4" y="3" width="16" height="18" rx="1" />
    <path d="M9 21v-4h6v4" />
    <path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01" strokeLinecap="round" />
  </svg>
);

const EDUCATION = [
  {
    years: "2022 - 2026",
    title: "Bachelor in Software Engineering",
    place: "Comsats University Islamabad, Attock Campus",
    grade: "CGPA: 3.74",
    icon: <IconGraduationCap />,
  },
  {
    years: "2020 - 2022",
    title: "Intermediate in ICS",
    place: "Punjab Daanish College, Attock Campus",
    grade: "Marks: 997 / 1100",
    icon: <IconSchool />,
  },
  {
    years: "2018 - 2020",
    title: "Matriculation in Science",
    place: "Punjab Daanish College, Attock Campus",
    grade: "Marks: 1032 / 1100",
    icon: <IconSchool />,
  }
];

const STATS = [
  { num: "3", suffix: "+", label: "Completed Projects" },
  { num: "95", suffix: "%", label: "Client satisfaction" },
  { num: "2", suffix: "+", label: "Years of experience" },
];

/* ---- Update these with your real achievements & experience ---- */
const ACHIEVEMENTS = [
  {
    title: "Final Year Project Recognition",
    text: "Recognized for the AI-Based University Surveillance System among final year projects.",
    year: "2026",
  },
  {
    title: "Academic Merit Scholarship",
    text: "Awarded a merit-based scholarship for consistent academic performance.",
    year: "2022",
  },
  {
    title: "NSCT Test",
    text: "I have scored 94.4% percentile in NSCT Test, which is a national level test for students.",
    year: "2026",
  },
];

const EXPERIENCE = [
  {
    years: "2025 - Present",
    title: "Freelance Full Stack Developer",
    place: "Self-employed",
    icon: <IconBriefcase />,
  },
  {
    years: "2025 - 2025",
    title: "Software Developer Intern",
    place: "Najoomi Technologies, NIC Islamabad",
    icon: <IconBuilding />,
  },
];

export default function About() {
  return (
    <div className="about-page">
      <Header active="About" />

      {/* ---- Intro row: heading/text + photo ---- */}
      <section className="about-intro">
        <div className="container about-intro__inner">
          <div>
            <p className="about-eyebrow">
              <span className="about-eyebrow__rule" /> About me
            </p>
            <h1 className="about-intro__title">
              Passionate about Building Intelligent Software Solutions
              <span className="accent">.</span>
            </h1>
            <p className="about-intro__text">
              I am a Software Engineer and Full-Stack Developer passionate about building modern Software applications and AI-driven solutions. I enjoy transforming ideas into reality through code and continuously learning new technologies to create impactful and innovative digital experiences
            </p>

            <div className="about-stats">
              {STATS.map((s) => (
                <div className="about-stat" key={s.label}>
                  <div className="about-stat__num">
                    {s.num}
                    <span className="accent">{s.suffix}</span>
                  </div>
                  <div className="about-stat__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-media">
            <div className="about-ring">
              <span className="about-arrow about-arrow--left">&lt;</span>
              <img
                src={ProfilePhoto}
                alt="Jensen Omega"
                className="about-photo"
              />
              <span className="about-arrow about-arrow--right">&gt;</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---- What I do / Skills / Education ---- */}
      <section className="about-details">
        <div className="container about-details__grid">
          <div>
            <p className="about-eyebrow about-eyebrow--dash">What I do</p>
            <ul className="about-services">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <span className="about-service__icon">{s.icon}</span>
                  <div>
                    <div className="about-service__title">{s.title}</div>
                    <p className="about-service__text">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="about-eyebrow about-eyebrow--dash">Skills</p>

            <div className="about-skills-group">
              <p className="about-skills-heading">Technical Skills</p>
              <div className="about-skills">
                {TECHNICAL_SKILLS.map((skill) => (
                  <span className="about-skill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-skills-group">
              <p className="about-skills-heading">Non-Technical Skills</p>
              <div className="about-skills">
                {NON_TECHNICAL_SKILLS.map((skill) => (
                  <span className="about-skill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <p className="about-eyebrow about-eyebrow--dash about-eyebrow--gap">Education</p>
            <ul className="about-timeline">
              {EDUCATION.map((e) => (
                <li key={e.title}>
                  <span className="about-timeline__icon">{e.icon}</span>
                  <div className="about-timeline__body">
                    <div className="about-timeline__years">{e.years}</div>
                    <div className="about-timeline__title">{e.title}</div>
                    <div className="about-timeline__place">{e.place}</div>
                    {e.grade && (
                      <div className="about-timeline__grade">{e.grade}</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- Achievements / Experience ---- */}
      <section className="about-extra">
        <div className="container about-details__grid">
          <div>
            <p className="about-eyebrow about-eyebrow--dash">Achievements</p>
            <ul className="about-achievements">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title}>
                  <span className="about-achievement__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z" />
                      <path d="M7 5H4a3 3 0 0 0 3 5M17 5h3a3 3 0 0 1-3 5" />
                    </svg>
                  </span>
                  <div>
                    <div className="about-achievement__head">
                      <span className="about-achievement__title">{a.title}</span>
                      <span className="about-achievement__year">{a.year}</span>
                    </div>
                    <p className="about-achievement__text">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="about-eyebrow about-eyebrow--dash">Experience</p>
            <ul className="about-timeline">
              {EXPERIENCE.map((e) => (
                <li key={e.title}>
                  <span className="about-timeline__icon">{e.icon}</span>
                  <div className="about-timeline__body">
                    <div className="about-timeline__years">{e.years}</div>
                    <div className="about-timeline__title">{e.title}</div>
                    <div className="about-timeline__place">{e.place}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
