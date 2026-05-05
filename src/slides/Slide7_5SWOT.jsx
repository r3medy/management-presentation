export default function Slide7_5SWOT() {
  return (
    <div className="slide">
      <span className="section-label">Operations &middot; Environmental Scan</span>
      <h2
        className="slide-title"
        style={{ fontSize: "clamp(22px, 2.8vw, 38px)", marginBottom: "clamp(8px, 1.5vh, 20px)" }}
      >
        SWOT Analysis
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: "clamp(24px, 3.5vw, 48px)",
          rowGap: "clamp(8px, 1.5vh, 20px)",
        }}
      >
        {/* Strengths */}
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "clamp(8px, 1.2vh, 16px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "clamp(4px, 0.8vh, 12px)" }}>
            <h3 className="col-heading" style={{ margin: 0, fontSize: "clamp(14px, 1.5vw, 22px)" }}>Strengths</h3>
            <span style={{ fontSize: "clamp(7px, 0.7vw, 9px)", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--accent)" }}>Internal &middot; Favourable</span>
          </div>
          <ul className="swot-list">
            <li><strong>End-to-End ownership:</strong> No outsourcing; full control from scouting to setup.</li>
            <li><strong>Team Alignment:</strong> Strong synergy between Operations, Sales, and Production.</li>
            <li><strong>Performance Culture:</strong> Driven by defined KPIs and regular reviews.</li>
          </ul>
        </div>

        {/* Weaknesses */}
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "clamp(8px, 1.2vh, 16px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "clamp(4px, 0.8vh, 12px)" }}>
            <h3 className="col-heading" style={{ margin: 0, fontSize: "clamp(14px, 1.5vw, 22px)" }}>Weaknesses</h3>
            <span style={{ fontSize: "clamp(7px, 0.7vw, 9px)", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brown-light)" }}>Internal &middot; Unfavourable</span>
          </div>
          <ul className="swot-list">
            <li><strong>High Dependency:</strong> Small team size creates heavy reliance during peak periods.</li>
            <li><strong>Regional Focus:</strong> International expansion is a goal rather than a reality.</li>
            <li><strong>Operational Pressure:</strong> Intense demand to maintain 100% on-time delivery.</li>
          </ul>
        </div>

        {/* Opportunities */}
        <div style={{ paddingTop: "clamp(4px, 0.8vh, 12px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "clamp(4px, 0.8vh, 12px)" }}>
            <h3 className="col-heading" style={{ margin: 0, fontSize: "clamp(14px, 1.5vw, 22px)" }}>Opportunities</h3>
            <span style={{ fontSize: "clamp(7px, 0.7vw, 9px)", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--accent)" }}>External &middot; Favourable</span>
          </div>
          <ul className="swot-list">
            <li><strong>Customer Retention:</strong> Following up with existing clients for upcoming shows.</li>
            <li><strong>Market Diversity:</strong> Expansion into diverse cross-industry client portfolios.</li>
            <li><strong>Market Leadership:</strong> Leveraging a fragmented landscape with limited end-to-end rivals.</li>
          </ul>
        </div>

        {/* Threats */}
        <div style={{ paddingTop: "clamp(4px, 0.8vh, 12px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "clamp(4px, 0.8vh, 12px)" }}>
            <h3 className="col-heading" style={{ margin: 0, fontSize: "clamp(14px, 1.5vw, 22px)" }}>Threats</h3>
            <span style={{ fontSize: "clamp(7px, 0.7vw, 9px)", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--brown-light)" }}>External &middot; Unfavourable</span>
          </div>
          <ul className="swot-list">
            <li><strong>Market Volatility:</strong> Risk of event cancellations and industry disruptions.</li>
            <li><strong>Cost Inflation:</strong> Rising material and logistics expenses affecting margins.</li>
            <li><strong>Digital Substitution:</strong> Competitive risk from virtual and hybrid event models.</li>
          </ul>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .swot-list {
          font-family: var(--font-sans);
          font-size: clamp(10px, 1.05vw, 14px);
          font-weight: 300;
          color: var(--brown-medium);
          line-height: 1.5;
          padding-left: 1.2em;
          list-style: none;
          margin: 0;
        }
        .swot-list li {
          position: relative;
          padding-left: 1.2em;
          margin-bottom: 4px;
        }
        .swot-list li::before {
          content: "•";
          position: absolute;
          left: 0;
          color: var(--accent);
          font-weight: 500;
        }
        .swot-list li strong {
          font-weight: 500;
          color: var(--brown-dark);
        }
      `}} />
    </div>
  );
}
