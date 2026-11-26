
import { useState } from "react";
import "./Skill.css";

import htmlIcon from "./assets/html.webp";
import cssIcon from "./assets/css.webp";
import jsIcon from "./assets/JS.webp";
import reactIcon from "./assets/React.webp";
import jqueryIcon from "./assets/jquery.webp";
import sqlIcon from "./assets/Sql.jpg";

const CORE_SKILLS = [
  { name: "HTML5", role: "Semantic Markup & Accessibility", icon: htmlIcon, category: "frontend" },
  { name: "CSS3 & SCSS", role: "Responsive Layouts & Bootstrap", icon: cssIcon, category: "frontend" },
  { name: "JavaScript (ES6+)", role: "Dynamic UI & Validations", icon: jsIcon, category: "frontend" },
  { name: "React JS & Redux", role: "SPA State & Modular Components", icon: reactIcon, category: "frontend" },
  { name: "jQuery", role: "DOM Manipulation & Legacy UI", icon: jqueryIcon, category: "frontend" },
  { name: "SQL Databases", role: "Data Querying & Validation", icon: sqlIcon, category: "backend" },
];

const ENTERPRISE_SKILLS = [
  {
    title: "CMS & Experience Platforms",
    items: ["Adobe Experience Manager (AEM 6.5)", "Generic Templates", "Reusable Component Libraries"],
  },
  {
    title: "Backend & Java Stack",
    items: ["Core Java", "Sling Models", "OSGi Servlets", "OOP Architecture"],
  },
  {
    title: "UI Engineering & Quality",
    items: ["Responsive Web Design (RWD)", "Bootstrap", "Cross-Browser Sanity Testing"],
  },
  {
    title: "Version Control & Tools",
    items: ["Git", "GitHub", "GitLab", "NPM", "ServiceNow", "VS Code", "Sublime Text"],
  },
];

function Skills() {
  const [skillFilter, setSkillFilter] = useState("all");

  const filteredSkills =
    skillFilter === "all"
      ? CORE_SKILLS
      : CORE_SKILLS.filter((skill) => skill.category === skillFilter);

  return (
    <section className="section">
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Tech Stack</span>
          <h2>Core Technologies & Tools</h2>
        </div>

        <div className="filter-tabs">
          {["all", "frontend", "backend"].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${skillFilter === tab ? "active" : ""}`}
              onClick={() => setSkillFilter(tab)}
            >
              {tab === "all"
                ? "All Core Icons"
                : tab === "frontend"
                ? "Frontend & UI"
                : "Database & Backend"}
            </button>
          ))}
        </div>

        <div className="icon-grid">
          {filteredSkills.map((skill) => (
            <div key={skill.name} className="skill-icon-card">
              <div className="icon-wrapper">
                <img src={skill.icon} alt={skill.name} />
              </div>

              <h4>{skill.name}</h4>
              <p>{skill.role}</p>
            </div>
          ))}
        </div>

        <div className="matrix-grid">
          {ENTERPRISE_SKILLS.map((group) => (
            <div key={group.title} className="matrix-card">
              <h4>{group.title}</h4>

              <div className="pill-list">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
