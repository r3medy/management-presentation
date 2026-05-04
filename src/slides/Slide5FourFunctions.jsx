export default function Slide5FourFunctions() {
  const items = [
    { label: 'Planning', desc: 'Scouting events, setting goals, building the action plan' },
    { label: 'Organizing', desc: 'Structuring teams, defining spans, distributing authority' },
    { label: 'Directing', desc: 'Leading people, making decisions, igniting motivation' },
    { label: 'Controlling', desc: 'Measuring outcomes, tracking KPIs, solving problems' },
  ];

  return (
    <div className="slide slide-centered">
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(20px, 2.4vw, 34px)',
        fontWeight: 500,
        fontStyle: 'italic',
        color: 'var(--brown-medium)',
        lineHeight: 1.4,
        maxWidth: '60ch',
        marginBottom: 'clamp(28px, 4vh, 56px)',
      }}>
        Management is the shared practice that connects every team at Confero.
      </p>

      <div style={{
        display: 'flex',
        gap: 'clamp(12px, 1.5vw, 24px)',
        width: '100%',
        maxWidth: '900px',
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}>
        {items.map((item) => (
          <div key={item.label} style={{
            flex: '1 1 180px',
            maxWidth: '220px',
            background: 'var(--surface)',
            padding: 'clamp(14px, 2vw, 24px) clamp(12px, 1.5vw, 20px)',
            textAlign: 'center',
          }}>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(18px, 2vw, 28px)',
              fontWeight: 700,
              color: 'var(--brown-dark)',
              marginBottom: '6px',
              letterSpacing: '0.01em',
            }}>
              {item.label}
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(11px, 1vw, 14px)',
              fontWeight: 300,
              color: 'var(--brown-light)',
              lineHeight: 1.45,
            }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
