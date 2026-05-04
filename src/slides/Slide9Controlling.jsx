export default function Slide9Controlling() {
  return (
    <div className="slide">
      <span className="section-label">Production &middot; Step Four</span>
      <h2
        className="slide-title"
        style={{ fontSize: "clamp(24px, 3vw, 42px)", marginBottom: "clamp(14px, 2vh, 24px)" }}>
        Controlling
      </h2>

      <div className="two-col">
        <div>
          <h3 className="col-heading">Key Performance Indicators</h3>
          <div className="kpi-grid">
            {[
              { value: "100%", label: "On-time booth setup: zero late openings" },
              { value: "≥ 70", label: "Client Net Promoter Score target" },
              { value: "≥ $500K", label: "Revenue per quarter" },
              { value: "≥ 12%", label: "Average sales increase after event" },
            ].map((kpi) => (
              <div key={kpi.label} className="kpi-card">
                <div className="kpi-value">{kpi.value}</div>
                <div className="kpi-label">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ marginBottom: "clamp(20px, 3vh, 36px)" }}>
            <h3 className="col-heading">Monitoring</h3>
            <ul
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(12px, 1.15vw, 16px)",
                fontWeight: 300,
                color: "var(--brown-medium)",
                lineHeight: 1.9,
                paddingLeft: "1.2em",
                listStyle: "none",
              }}>
              {[
                "Weekly production check-ins with all three teams",
                "Mid-build client walkthroughs before final assembly",
                "Post-show review meeting capturing wins and lessons learned",
                "Monthly KPI review against quarterly targets",
              ].map((item, i) => (
                <li key={i} style={{ position: "relative", paddingLeft: "1.2em" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      color: "var(--accent)",
                      fontWeight: 500,
                    }}>
                    &#8226;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="col-heading">Problem-Solving</h3>
            <p className="col-text">
              Root cause analysis within <strong>48 hours</strong> of any incident. If a booth
              arrives damaged, the Production Manager owns the fix.{" "}
              <strong>No blame, just resolution.</strong> One to two support agents remain on
              standby at every event to handle any booth issues on the spot.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
