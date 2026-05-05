export default function Slide6_5ActionPlan() {
  const steps = [
    {
      title: "Event Scanning",
      time: "24-48 Hours",
      owner: "Operation Analysts",
      desc: "Identify upcoming conferences using industry databases and event portals.",
    },
    {
      title: "Data Extraction",
      time: "Within 72 Hours",
      owner: "Operations Team",
      desc: "Collect exhibitor lists, company profiles, and basic event details.",
    },
    {
      title: "Company Filtering",
      time: "2-3 Days",
      owner: "Operations Team",
      desc: "Group companies based on industry, booth size, and strategic relevance.",
    },
    {
      title: "Sales Assignment",
      time: "Within 24 Hours",
      owner: "Operations Team",
      desc: "Distribute qualified leads from filtering to Sales representatives and schedule meetings with client.",
    },
    {
      title: "Tailor Design",
      time: "Post-Contact",
      owner: "Design Team",
      desc: "Develop booth concepts tailored to specific client brand requirements.",
    },
    {
      title: "Production Handoff",
      time: "5 Business Days",
      owner: "Production Team",
      desc: "Final handoff and logistics coordination post-design approval.",
    },
  ];

  return (
    <div className="slide" style={{ padding: '4% 7%' }}>
      <span className="section-label">Operations &middot; Workflow</span>
      <h2
        className="slide-title"
        style={{ fontSize: "clamp(22px, 2.8vw, 38px)", marginBottom: "clamp(12px, 2vh, 24px)" }}
      >
        Action Plan
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(16px, 2vh, 24px)' }}>
        {steps.map((step, i) => (
          <div key={i} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: 'clamp(12px, 1.5vw, 20px)', marginBottom: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(14px, 1.4vw, 20px)',
                fontWeight: 600,
                color: 'var(--brown-dark)',
              }}>
                {i + 1}. {step.title}
              </h3>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(8px, 0.8vw, 10px)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--accent)',
              }}>
                {step.time}
              </span>
            </div>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(10px, 1vw, 13px)',
              fontWeight: 300,
              color: 'var(--brown-medium)',
              lineHeight: 1.5,
            }}>
              <strong style={{ fontWeight: 500, color: 'var(--brown-light)', textTransform: 'uppercase', fontSize: '9px', letterSpacing: '0.05em' }}>
                {step.owner}:
              </strong>{" "}
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
