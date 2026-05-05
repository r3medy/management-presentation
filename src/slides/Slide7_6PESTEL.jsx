export default function Slide7_6PESTEL() {
  return (
    <div className="slide" style={{ padding: '4% 7%' }}>
      <span className="section-label">Operations &middot; Environmental Scan</span>
      <h2
        className="slide-title"
        style={{ fontSize: "clamp(22px, 2.8vw, 38px)", marginBottom: "clamp(8px, 1.5vh, 20px)" }}
      >
        PESTEL Analysis
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: "clamp(24px, 3.5vw, 48px)",
          rowGap: "clamp(6px, 1.2vh, 16px)",
        }}
      >
        {/* Political */}
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "clamp(6px, 1vh, 14px)" }}>
          <h3 className="pestel-heading">Political</h3>
          <p className="pestel-text">
            Selective event participation based on ethical and political alignment.
          </p>
        </div>

        {/* Economic */}
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "clamp(6px, 1vh, 14px)" }}>
          <h3 className="pestel-heading">Economic</h3>
          <p className="pestel-text">
            Inflationary pressures impacting material, labor, and logistics expenditures.
          </p>
        </div>

        {/* Social */}
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "clamp(6px, 1vh, 14px)" }}>
          <h3 className="pestel-heading">Social</h3>
          <p className="pestel-text">
            Evolving client expectations for creative and high-engagement brand experiences.
          </p>
        </div>

        {/* Technological */}
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "clamp(6px, 1vh, 14px)" }}>
          <h3 className="pestel-heading">Technological</h3>
          <p className="pestel-text">
            Harnessing advanced design software and CRM systems for superior visualization.
          </p>
        </div>

        {/* Environmental */}
        <div>
          <h3 className="pestel-heading">Environmental</h3>
          <p className="pestel-text">
            Growing preference for sustainable materials and eco-friendly exhibition solutions.
          </p>
        </div>

        {/* Legal */}
        <div>
          <h3 className="pestel-heading">Legal</h3>
          <p className="pestel-text">
            Strict compliance with safety and construction standards for booth assembly.
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .pestel-heading {
          font-family: var(--font-serif);
          font-size: clamp(14px, 1.4vw, 20px);
          font-weight: 600;
          color: var(--brown-dark);
          margin-bottom: 4px;
          letter-spacing: -0.01em;
        }
        .pestel-text {
          font-family: var(--font-sans);
          font-size: clamp(10px, 1.05vw, 14px);
          font-weight: 300;
          color: var(--brown-medium);
          line-height: 1.5;
        }
      `}} />
    </div>
  );
}
