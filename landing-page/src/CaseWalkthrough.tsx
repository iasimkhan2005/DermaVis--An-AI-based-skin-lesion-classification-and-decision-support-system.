import { useEffect, useRef, useState } from "react";
import referenceLesion from "./assets/reference-lesion.png";
import referenceGradcam from "./assets/reference-gradcam.png";

const steps = [
  { id: "intake", title: "Image intake", description: "Submit and validate" },
  { id: "assessment", title: "AI assessment", description: "View prediction and image" },
  { id: "review", title: "Clinician review", description: "Record a decision" },
  { id: "report", title: "Report approval", description: "Review and approve" },
];

const imageViews = [
  { id: "original", label: "Original", caption: "Original lesion image from the reference slide." },
  { id: "gradcam", label: "Grad-CAM", caption: "Grad-CAM from the reference slide. Warmer colors show which regions the model emphasized." },
  { id: "segmentation", label: "Segmentation", caption: "Illustrative segmentation. The shading traces an approximate lesion boundary." },
] as const;

const decisions = [
  { value: "Reviewed", label: "Record review" },
  { value: "Manual referral", label: "Record manual referral" },
];

export function CaseWalkthrough() {
  const [stepIndex, setStepIndex] = useState(0);
  const [available, setAvailable] = useState(true);
  const [selectedView, setSelectedView] = useState<(typeof imageViews)[number]>(imageViews[0]);
  const [decision, setDecision] = useState(decisions[0].value);
  const [approved, setApproved] = useState(false);
  const activeHeading = useRef<HTMLHeadingElement>(null);
  const focusStep = useRef(false);
  const reportStatus = useRef<HTMLSpanElement>(null);
  const step = steps[stepIndex];
  const canCompare = step.id === "assessment" && available;
  const view = canCompare ? selectedView : imageViews[0];

  useEffect(() => {
    if (focusStep.current) {
      activeHeading.current?.focus();
      focusStep.current = false;
    }
  }, [stepIndex]);

  useEffect(() => {
    if (approved) reportStatus.current?.focus();
  }, [approved]);

  function showStep(index: number) {
    if (index === stepIndex) return;
    focusStep.current = true;
    setStepIndex(index);
  }

  return (
    <div className="walkthrough" id="workspace" data-reveal="">
      <ol className="steps" aria-label="Case walkthrough steps">
        {steps.map(({ id, title, description }, index) => (
          <li key={id}>
            <button
              type="button"
              aria-controls={`panel-${id}`}
              aria-current={index === stepIndex ? "step" : undefined}
              onClick={() => showStep(index)}
            >
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span><strong>{title}</strong><small>{description}</small></span>
            </button>
          </li>
        ))}
      </ol>

      <div className="app-shell">
        <header className="app-header">
          <div><span className="app-name">DermaVis</span><span className="app-divider" aria-hidden="true" /><span>Doctor workspace</span></div>
          <span className="chip">Prototype preview</span>
        </header>
        <div className="app-content">
          <div className="app-panels">
            <section className="app-panel reveal-panel" id="panel-intake" aria-labelledby="intake-title" hidden={step.id !== "intake"}>
              <p className="panel-label">New case</p>
              <h3 id="intake-title" tabIndex={-1} ref={step.id === "intake" ? activeHeading : undefined}>Submit a lesion image</h3>
              <p>The doctor selects a JPEG or PNG. DermaVis checks the file before sending the image for assessment.</p>
              <div className="app-record"><span className="file-icon" aria-hidden="true" /><span><strong>reference-lesion.png</strong><small>Example file passes validation</small></span></div>
            </section>

            <section className="app-panel reveal-panel" id="panel-assessment" aria-labelledby="assessment-title" hidden={step.id !== "assessment"}>
              <p className="panel-label">AI assessment</p>
              <h3 id="assessment-title" tabIndex={-1} ref={step.id === "assessment" ? activeHeading : undefined}>Review the sample prediction</h3>
              <div className="app-record assessment-result" aria-live="polite">
                <span>
                  <small>{available ? "Example predicted class" : "Example assessment status"}</small>
                  <strong>{available ? "Basal cell carcinoma" : "Assessment unavailable"}</strong>
                </span>
              </div>
              <p>{available
                ? "Compare the reference lesion and Grad-CAM heatmap, or view an illustrative segmentation. The fictional prediction is separate from the reference images."
                : "The original image remains available for the clinician to review."}</p>
              <details className="assessment-options">
                <summary>Change demo outcome</summary>
                <label className="field-label" htmlFor="assessment-scenario">Example outcome</label>
                <div className="select-wrap">
                  <select
                    id="assessment-scenario"
                    value={available ? "available" : "unavailable"}
                    onChange={(event) => {
                      setAvailable(event.target.value === "available");
                      setApproved(false);
                    }}
                  >
                    <option value="available">Assessment available</option>
                    <option value="unavailable">Assessment unavailable</option>
                  </select>
                </div>
              </details>
            </section>

            <section className="app-panel reveal-panel" id="panel-review" aria-labelledby="review-title" hidden={step.id !== "review"}>
              <p className="panel-label">Clinician review</p>
              <h3 id="review-title" tabIndex={-1} ref={step.id === "review" ? activeHeading : undefined}>Record an independent decision</h3>
              <p>{available
                ? "The doctor can consider the model output alongside their own findings."
                : "The doctor can still review the image and record a manual referral."}</p>
              <fieldset>
                <legend className="field-label">Example clinician decision</legend>
                {decisions.map(({ value, label }) => (
                  <label className="choice" key={value}>
                    <input
                      type="radio"
                      name="decision"
                      value={value}
                      checked={decision === value}
                      onChange={() => {
                        setDecision(value);
                        setApproved(false);
                      }}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>
            </section>

            <section className="app-panel reveal-panel" id="panel-report" aria-labelledby="report-title" hidden={step.id !== "report"}>
              <p className="panel-label">Report preview</p>
              <h3 id="report-title" tabIndex={-1} ref={step.id === "report" ? activeHeading : undefined}>Approve the review report</h3>
              <dl className="report">
                <div><dt>Report status</dt><dd><span className="chip" role="status" tabIndex={-1} ref={reportStatus}>{approved ? "Approved in demo" : "Draft"}</span></dd></div>
                <div><dt>Clinician decision</dt><dd>{decision}</dd></div>
                <div><dt>AI assessment</dt><dd>{available ? "Fictional class shown" : "Unavailable"}</dd></div>
              </dl>
              <button type="button" className="button button-outline app-approve" disabled={approved} onClick={() => setApproved(true)}>
                {approved ? "Approval simulated" : "Simulate approval"}
              </button>
              <p className="panel-note">In the planned workflow, final PDF export requires clinician approval.</p>
            </section>
          </div>

          <figure className="case-image" id="lesion-viewer" data-view={view.id}>
            <fieldset className="image-views" hidden={!canCompare}>
              <legend>Compare image views</legend>
              {imageViews.map((item) => (
                <label key={item.id}>
                  <input type="radio" name="image-view" value={item.id} checked={selectedView.id === item.id} onChange={() => setSelectedView(item)} />
                  <span>{item.label}</span>
                </label>
              ))}
            </fieldset>
            <div className="lesion-image">
              <img className="reference-lesion" src={referenceLesion} width="439" height="305" loading="lazy" alt="Reference close-up of a dark pigmented skin lesion" />
              <img className="reference-gradcam" src={referenceGradcam} width="469" height="296" loading="lazy" alt="Heatmap over the reference lesion, with warmer colors concentrated near the center" />
              <span className="lesion-overlay" aria-hidden="true" />
            </div>
            <figcaption aria-live="polite">{view.caption}</figcaption>
          </figure>
        </div>
        <footer className="app-footer">
          <span aria-live="polite" aria-atomic="true">Step {stepIndex + 1} of {steps.length} · {step.title}</span>
          <div>
            <button className="button button-outline" type="button" disabled={stepIndex === 0} onClick={() => showStep(stepIndex - 1)}>Back</button>
            <button className="button button-primary" type="button" hidden={stepIndex === steps.length - 1} onClick={() => showStep(stepIndex + 1)}>Continue</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
