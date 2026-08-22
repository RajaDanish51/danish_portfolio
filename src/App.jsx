import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css"; // global tokens: --bg, --accent, .btn, .header, .footer, etc.

import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import ProjectDetails from "./ProjectDetails";
import Contact from "./Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/contacts" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}