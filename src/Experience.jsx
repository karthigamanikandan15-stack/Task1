
import "./Experience.css";

function Experience() {
  return (
    <section className="section section-alt">
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Career Timeline</span>
          <h2>Work Experience</h2>
        </div>

        <div className="timeline-card">

          <div className="timeline-header">
            <div>
              <h3>AEM Full Stack Developer</h3>
              <p className="company">HCL Technologies</p>
            </div>

            <span className="date-badge">
              Jan 2022 – Present
            </span>
          </div>

          <ul className="impact-list">
            <li>
              Designed and developed enterprise-level web applications from
              rough wireframes to interactive production pages using{" "}
              <strong>AEM, HTML5, CSS3, SCSS, and JavaScript</strong>.
            </li>

            <li>
              Developed reusable UI components and generic templates/modules,
              significantly improving authoring speed and development
              efficiency.
            </li>

            <li>
              Implemented Responsive Web Design (RWD) techniques to optimize
              site performance across mobile, tablet, and desktop viewports.
            </li>

            <li>
              Executed thorough cross-browser functionality testing and sanity
              checks to ensure uniform rendering across all major browsers.
            </li>

            <li>
              Led and mentored offshore teams, providing technical guidance
              and enforcing enterprise code quality standards.
            </li>

            <li>
              Collaborated directly with stakeholders and cross-functional
              teams to deliver releases on schedule.
            </li>
          </ul>

        </div>
      </div>
    </section>
  );
}

export default Experience;
