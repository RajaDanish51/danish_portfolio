import React from "react";
import sampleImage from "./assets/sample_image.jpg";
import universityMonitoringImg from "./assets/university_monitoring_home.png";
import onlineQuranCentreImg from "./assets/onlinequrancentre_home.png";

import uni1 from "./assets/uni1.jpeg";
import uni2 from "./assets/uni2.jpeg";
import uni3 from "./assets/uni3.jpeg";
import uni4 from "./assets/uni4.jpeg";
import uni5 from "./assets/uni5.jpeg";
import uni6 from "./assets/uni6.jpeg";

import onlinequran1 from "./assets/onlinequran1.png";
import onlinequran2 from "./assets/onlinequran2.png";
import onlinequran3 from "./assets/onlinequran3.png";

/**
 * Single source of truth for all project data.
 * Home.jsx, Projects.jsx, and ProjectDetails.jsx all import from here.
 *
 * `id` is used in the URL: /projects/:id — keep it short, lowercase, hyphenated, unique.
 *
 * Fields used only on the ProjectDetails page (all optional — the page
 * falls back gracefully if a project doesn't have them yet):
 *   heroPreview     - big mockup/screenshot shown at the top of the detail page
 *   aboutParagraphs - array of paragraph strings for "About The Project"
 *   aboutIcon       - icon shown next to the About text
 *   keyFeatures     - array of { icon, title, text } for the feature card grid
 *   screenshots     - array of { label, preview } for the screenshot strip
 *   isApp           - true if the project is an app/system with no public live URL;
 *                      "View Live Project" shows an info modal instead of navigating
 *
 * `media` is the single landscape image used on Home.jsx and Projects.jsx
 * card thumbnails (and as a fallback hero image on ProjectDetails if
 * heroPreview isn't set).
 */

/* ---------- small reusable icons ---------- */
const IconCamera = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 4h4l2-2h4l2 2h4v14H4V4Z" />
    <circle cx="12" cy="12" r="3.5" />
  </svg>
);
const IconFight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="7" cy="6" r="2" />
    <circle cx="17" cy="6" r="2" />
    <path d="M4 14l3-3 3 2 3-2 3 3M4 14v6M20 14v6M10 13v7M14 13v7" />
  </svg>
);
const IconBell = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
);
const IconClipboard = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="5" y="4" width="14" height="17" rx="1.5" />
    <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
    <path d="M9 11h6M9 15h6" strokeLinecap="round" />
  </svg>
);
const IconBarChart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeLinecap="round" />
  </svg>
);
const IconCloudUpload = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M7 18a4 4 0 0 1-1-7.9A5 5 0 0 1 16 8a4.5 4.5 0 0 1 1 8.9" />
    <path d="M12 12v7M9 15l3-3 3 3" strokeLinecap="round" />
  </svg>
);

/* ---------- reusable screenshot image wrapper ---------- */
const ScreenshotImage = ({ src, label }) => (
  <img src={src} alt={label} className="screenshot-img" />
);

export const PROJECTS = [
  {
    id: "ai-surveillance-system",
    title: "AI-Based University Environment Monitoring System",
    category: ["App Development", "API"],
    tags: ["Fighting Detection", "AI", "Computer Vision", "Real-Time Monitoring"],
    desc: "An AI system that detects abnormal activities such as fighting and smoking from CCTV and recorded videos.",
    aboutParagraphs: [
      "The AI-Based University Environment Monitoring System is a real-time surveillance solution designed to enhance campus safety by automatically detecting abnormal activities such as fighting, fire, smoking, and weapon detection. The system captures live video feeds, analyzes them using deep learning models, and instantly generates alerts to notify the authorities.",
      "The project is built using Python, TensorFlow, and OpenCV for video processing and model inference. CNN-based deep learning models are trained on large datasets to detect suspicious activities with high accuracy. The backend is developed with Node.js and Express, while the frontend is built using React.js for a responsive dashboard. Alerts and event logs are stored in a PostgreSQL database, and the system is deployed on AWS for scalability and reliability.",
    ],
    aboutIcon: <IconCamera />,
    techStack: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "Python", "TensorFlow", "OpenCV", "PostgreSQL", "AWS"],
    keyFeatures: [
      { icon: <IconCamera />, title: "Real-time Monitoring", text: "Live video feed monitoring from multiple cameras across the campus." },
      { icon: <IconFight />, title: "Fighting Detection", text: "AI model detects fights in real-time and triggers instant alerts." },
      { icon: <IconBell />, title: "Instant Alerts", text: "Immediate notifications sent to admins and security personnel." },
      { icon: <IconClipboard />, title: "Event Logging", text: "All incidents are automatically logged with timestamps." },
      { icon: <IconBarChart />, title: "Dashboard Analytics", text: "Visual analytics and reports to track incidents and campus safety." },
      { icon: <IconCloudUpload />, title: "Video Upload Analysis", text: "Upload recorded videos to detect and analyze suspicious activities." },
    ],
    heroPreview: (
      <img
        src={universityMonitoringImg}
        alt="AI-Based University Environment Monitoring System"
        className="project-media__img"
      />
    ),
    screenshots: [
      { label: "Dashboard View", preview: <ScreenshotImage src={uni1} label="Dashboard View" /> },
      { label: "Live Feed", preview: <ScreenshotImage src={uni2} label="Live Feed" /> },
      { label: "Alerts", preview: <ScreenshotImage src={uni3} label="Alerts" /> },
      { label: "Event Logs", preview: <ScreenshotImage src={uni4} label="Event Logs" /> },
      { label: "Analytics", preview: <ScreenshotImage src={uni5} label="Analytics" /> },
      { label: "Settings", preview: <ScreenshotImage src={uni6} label="Settings" /> },
    ],
    github: "https://github.com/RajaDanish51/FYP_Project_-march-18-",
    live: "#",
    isApp: true,
    mediaSide: "right",
    media: (
      <img
        src={universityMonitoringImg}
        alt="AI-Based University Environment Monitoring System"
        className="project-media__img"
      />
    ),
  },
  {
    id: "quran-academy",
    title: "Islamabad Online Quran Academy",
    category: ["Web Development", "API"],
    tags: ["React js", "Express.js", "Javascript", "API", "MongoDB", "Node.js"],
    desc: "A full academy platform built to manage online Quran classes, student enrollment, and teacher scheduling through a clean, modern interface.",
    aboutParagraphs: [
      "Designed for an online Quran academy to manage students, teachers, and class scheduling in one place. Parents can enroll students, track attendance, and message teachers, while admins get a dashboard to manage classes and payments.",
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB"],
    keyFeatures: [
      { icon: <IconClipboard />, title: "Enrollment", text: "Student enrollment and class scheduling in a few clicks." },
      { icon: <IconBell />, title: "Messaging", text: "Direct messaging between teachers and students." },
      { icon: <IconBarChart />, title: "Attendance Tracking", text: "Automatic attendance logs for every class." },
    ],
    heroPreview: (
      <img
        src={onlineQuranCentreImg}
        alt="Islamabad Online Quran Academy"
        className="project-media__img"
      />
    ),
    screenshots: [
      { label: "Home Page", preview: <ScreenshotImage src={onlinequran1} label="Home Page" /> },
      { label: "Courses Page", preview: <ScreenshotImage src={onlinequran2} label="Courses Page" /> },
      { label: "Contact / Registration", preview: <ScreenshotImage src={onlinequran3} label="Contact / Registration" /> },
    ],
    github: "https://github.com/RajaDanish51/islamabadonlinequrancentre",
    live: "https://islamabadonlinequrancentre.com",
    mediaSide: "left",
    media: (
      <img
        src={onlineQuranCentreImg}
        alt="Islamabad Online Quran Academy"
        className="project-media__img"
      />
    ),
  },
  
];