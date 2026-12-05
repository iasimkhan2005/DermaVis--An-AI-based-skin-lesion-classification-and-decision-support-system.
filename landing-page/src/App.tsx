import { CaseWalkthrough } from "./CaseWalkthrough";
import clinicianPortrait from "./assets/clinician-portrait.webp";
import referenceLesion from "./assets/reference-lesion.png";

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header" id="top">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="DermaVis home"><span className="brand-mark" aria-hidden="true"></span>Derma<span>Vis</span></a>
          <nav aria-label="Main navigation">
            <a href="#workflow">Workflow</a>
            <a href="#research">Research</a>
            <a href="#roles">Who it’s for</a>
          </nav>
          <a className="button button-outline" href="#workspace">Explore the prototype</a>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span aria-hidden="true"></span> Research prototype</p>
              <h1 id="hero-title"><span>AI-assisted</span> <em>skin lesion</em> <span>review.</span></h1>
              <p className="hero-description">See how DermaVis would help doctors review a skin lesion image, consider an AI assessment across seven lesion categories, and approve their own report.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#workspace">Walk through a case</a>
                <a className="text-link" href="#research">View research progress</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-ring" aria-hidden="true"></div>
              <img className="hero-portrait" src={clinicianPortrait} width="880" height="1320" alt="Generated portrait of a clinician in teal scrubs holding a tablet" fetchPriority="high" />
              <div className="hero-card hero-card-image">
                <img src={referenceLesion} width="439" height="305" alt="" />
                <div><small>Sample case</small><strong>Image validated</strong></div>
              </div>
              <div className="hero-card hero-card-report">
                <span className="hero-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 15l3 3 5-5"/></svg></span>
                <div><small>Report status</small><strong>Awaiting clinician approval</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="showcase" id="workflow" aria-labelledby="workflow-title">
          <div className="wrap">
            <div className="showcase-heading">
              <div>
                <p className="section-label">Planned clinical workflow</p>
                <h2 id="workflow-title">Follow a case from image to report</h2>
              </div>
              <p>Step through the proposed doctor workspace using a fictional case and images from a reference slide.</p>
            </div>

            <CaseWalkthrough />
          </div>
        </section>

        <section className="research" id="research" aria-labelledby="research-title">
          <div className="wrap research-grid" data-reveal>
            <div>
              <p className="section-label">Project status</p>
              <h2 id="research-title">Where the project stands</h2>
            </div>
            <div className="status-list">
              <article><p className="panel-label">Early research</p><h3>Ran an initial seven-category experiment</h3><p>The team tested image preprocessing, from-scratch CNN training, and limited evaluation in a preliminary research run.</p></article>
              <article><p className="panel-label">Planned work</p><h3>Build the clinical workflow and evaluate model reliability</h3><p>The next phase includes the browser demo, a CNN and Transformer comparison, and testing how well model scores align with observed outcomes.</p></article>
            </div>
          </div>
        </section>

        <section className="roles" id="roles" aria-labelledby="roles-title">
          <div className="wrap" data-reveal>
            <p className="section-label">Who it’s for</p>
            <h2 id="roles-title">Roles in the proposed app</h2>
            <div className="role-list">
              <article>
                <span className="role-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4H5a2 2 0 0 0-2 2v1a5 5 0 0 0 10 0V6a2 2 0 0 0-2-2M8 12v3a5 5 0 0 0 10 0v-1"/><circle cx="18" cy="12" r="2"/></svg></span>
                <h3>Doctors</h3><p>Submit lesion images, review assessments, record clinical decisions or manual referrals, and approve reports.</p>
              </article>
              <article>
                <span className="role-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 22s7-3 7-9V6l-7-3-7 3v7c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/></svg></span>
                <h3>Administrators</h3><p>Provision clinician accounts, manage access, and review authorized operational logs.</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#top" aria-label="DermaVis home"><span className="brand-mark" aria-hidden="true"></span>Derma<span>Vis</span></a>
          <p>University research prototype for supervised demonstration. Clinical interpretation remains with the clinician.</p>
        </div>
      </footer>
    </>
  );
}
