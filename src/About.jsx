
import "./About.css";

function About() {
  return (
    <section className="section section-alt">
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Overview</span>
          <h2>Profile & Education</h2>
        </div>

        <div className="about-grid">

          <div className="card">
            <h3>Engineering Approach</h3>

            <p>
              Skilled in translating product owner requirements and rough
              wireframes into pixel-perfect, high-performance user interfaces.
              Adept at collaborating across cross-functional teams as well as
              driving independent feature delivery under tight deadlines.
            </p>

            <p>
              Experienced in building reusable UI components, generic AEM
              templates, and mentoring offshore developers to maintain strict
              enterprise code quality standards.
            </p>
          </div>

          <div className="card edu-card">
            <span className="tag">Education</span>

            <h3>Bachelor of Information Technology</h3>

            <p className="institution">
              E.M.G Yadava Women's College
            </p>

            <div className="edu-footer">
              <span>2016 – 2019</span>
              <span className="grade">Aggregate: 78%</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
