import './App.css'

function App() {
  return (
    <div className="resume-container">
      {/* Header Section */}
      <header className="resume-header">
        <h1>CHETAN SHARMA</h1>
        <p className="subtitle">SOFTWARE DEVELOPER | BACKEND DEVELOPER</p>
        <div className="contact-info">
          <span>New Delhi, India</span>
          <span className="separator">|</span>
          <a href="tel:+919717812881">+91 9717812881</a>
          <span className="separator">|</span>
          <a href="mailto:cs15june@gmail.com">cs15june@gmail.com</a>
        </div>
      </header>

      {/* Professional Summary */}
      <section className="resume-section">
        <h2>PROFESSIONAL SUMMARY</h2>
        <p>
          Backend-focused developer with experience building and deploying machine-learning-backed applications, 
          backend services and REST APIs. Hands-on with Python, Django, FastAPI, SQL and browser automation using 
          Playwright. Previously developed data-driven solutions at PropTiger, including a property price estimator 
          and lead-scoring system used to support business decisions. Stepped away from full-time corporate roles 
          due to health issues, staying engaged through teaching and self-directed learning.
        </p>
      </section>

      {/* Technical Skills */}
      <section className="resume-section">
        <h2>TECHNICAL SKILLS</h2>
        <div className="skills-grid">
          <div className="skill-row">
            <strong>Programming &amp; Data:</strong>
            <span>Python, SQL, scikit-learn, Statistics, Feature Engineering</span>
          </div>
          <div className="skill-row">
            <strong>Backend &amp; APIs:</strong>
            <span>FastAPI, Django, REST APIs</span>
          </div>
          <div className="skill-row">
            <strong>Databases &amp; Cloud:</strong>
            <span>MySQL, AWS Redshift</span>
          </div>
          <div className="skill-row">
            <strong>Tools &amp; Automation:</strong>
            <span>Git, Playwright, Page Object Model (POM), Browser Automation</span>
          </div>
        </div>
      </section>

      {/* Technical Projects */}
      <section className="resume-section">
        <h2>TECHNICAL PROJECTS</h2>

        <div className="entry-item">
          <div className="entry-header">
            <h3>
              AI Sales Copilot <span className="tech-stack">| Python, FastAPI, ML Lead Scoring, LLM Integration</span>
            </h3>
          </div>
          <ul>
            <li>
              Engineered an AI-driven sales intelligence backend combining predictive lead-scoring models with 
              behavioral engagement signals and LLM workflows to rank and prioritize high-intent prospects.
            </li>
            <li>
              Built modular API endpoints delivering explainable lead-priority rationales (&ldquo;Why this lead?&rdquo;), 
              next-best-action triggers, automated account summaries, and context-aware outreach drafts.
            </li>
          </ul>
        </div>

        <div className="entry-item">
          <div className="entry-header">
            <h3>
              URL Shortener <span className="tech-stack">| Python, FastAPI, SQL, Pydantic</span>
              <span className="project-links">
                {' '}| <a href="https://url-shortener-sdco.onrender.com/docs" target="_blank" rel="noopener noreferrer">Live Demo</a>
                {' '}| <a href="https://github.com/chetan7s/URL-Shortener" target="_blank" rel="noopener noreferrer">GitHub</a>
              </span>
            </h3>
          </div>
          <ul>
            <li>
              Designed and built a RESTful URL-shortening service in FastAPI featuring Pydantic request/response 
              validation, unique short-code generation, and low-latency HTTP redirects.
            </li>
            <li>
              Implemented persistent link storage and structured error handling for invalid or expired URLs, 
              exposing interactive OpenAPI documentation for endpoint testing.
            </li>
          </ul>
        </div>

        <div className="entry-item">
          <div className="entry-header">
            <h3>
              Playwright Automation Framework <span className="tech-stack">| Python, Playwright, Page Object Model (POM)</span>
            </h3>
          </div>
          <ul>
            <li>
              Architected a modular browser-automation framework from scratch using Python and Playwright, 
              encapsulating UI locators and user flows into reusable Page Object Model (POM) classes.
            </li>
            <li>
              Decoupled test logic from page structure with explicit wait strategies and clean assertions to 
              improve script maintainability and reduce flaky test failures.
            </li>
          </ul>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="resume-section">
        <h2>PROFESSIONAL EXPERIENCE</h2>

        <div className="entry-item">
          <div className="entry-header">
            <h3>
              Member of Technical Staff <span className="company-name">| PropTiger (Product-based Company) - Delhi NCR</span>
            </h3>
            <span className="date-range">Oct 2015 – Mar 2017</span>
          </div>
          <ul>
            <li>
              Developed and deployed machine-learning-backed applications using Python and Django, exposing 
              model functionality through REST APIs.
            </li>
            <li>
              Built a property price-estimation solution using XGBoost on 80,000+ property listings, achieving 
              90% accuracy on test data and flagging 18% of listings as potentially overpriced.
            </li>
            <li>
              Analyzed click and impression behavior across 100K+ visitors to identify engagement signals; applied 
              lead scoring and prioritization to 12K+ monthly leads to help sales teams focus on higher-intent prospects.
            </li>
            <li>
              Worked with Sales and Marketing to translate business requirements around lead quality and property 
              pricing into data-driven solutions.
            </li>
          </ul>
        </div>

        <div className="entry-item">
          <div className="entry-header">
            <h3>
              Co-founder <span className="company-name">| Headmaster - New Delhi</span>
            </h3>
            <span className="date-range">Jun 2014 – Sep 2015</span>
          </div>
          <ul>
            <li>
              Co-founded a live tutoring product supporting one-to-one and one-to-many sessions; worked with the 
              team on taking the product from idea to launch, including backend development coordination.
            </li>
            <li>
              Gathered teacher pain points and student feedback to guide product improvements and usability.
            </li>
          </ul>
        </div>

        <div className="entry-item">
          <div className="entry-header">
            <h3>
              Independent Math Tutor <span className="company-name">| Self-employed - New Delhi</span>
            </h3>
            <span className="date-range">Apr 2017 – Present</span>
          </div>
          <ul>
            <li>
              Manage an independent mathematics tutoring practice for Class 10 students.
            </li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="resume-section">
        <h2>EDUCATION</h2>
        <div className="entry-item">
          <div className="entry-header">
            <h3>
              B.Tech, Information Technology <span className="company-name">| USICT, GGSIPU, New Delhi</span>
            </h3>
            <span className="date-range">2015 | First Class, 70.4%</span>
          </div>
          <ul>
            <li>
              <strong>Entrance Merit:</strong> Secured All India Rank 24,500 in AIEEE (top ~2% nationwide), 
              qualifying for admission to Delhi Technological University (DTU).
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default App
