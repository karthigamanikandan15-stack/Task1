
import "./Projects.css";

function Projects() {
  return (
    <section className="section">
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Enterprise Delivery</span>
          <h2>Featured Project</h2>
        </div>

        <div className="project-showcase">

          <div className="project-top">
            <div>
              <span className="domain-tag">
                Banking & Financial Services
              </span>

              <h3>Deutsche Bank — Enterprise Web & SPA Platform</h3>
            </div>

            <div className="project-stack-tags">
              <span>AEM 6.5</span>
              <span>Java / OOP</span>
              <span>React JS</span>
              <span>Redux</span>
              <span>HTML5 / CSS3 / JS</span>
            </div>
          </div>

          <div className="project-columns">

            <div>
              <h4>Backend & Architecture</h4>

              <ul className="impact-list">
                <li>
                  Developed backend functionality using Java OOP principles
                  (encapsulation, inheritance, abstraction, polymorphism) for
                  modular business logic and data processing.
                </li>

                <li>
                  Built, tested, and deployed applications adhering to strict
                  banking security, scalability, and production reliability
                  standards.
                </li>
              </ul>
            </div>

            <div>
              <h4>Frontend & SPA Engineering</h4>

              <ul className="impact-list">
                <li>
                  Built interactive single-page application modules using{" "}
                  <strong>React JS and Redux</strong> alongside responsive
                  HTML5/CSS3/JavaScript interfaces.
                </li>

                <li>
                  Implemented client-side form validations, dynamic UI
                  interactions, and reusable utility functions that reduced
                  code duplication across modules.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
