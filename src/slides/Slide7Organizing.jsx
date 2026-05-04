const boxDark = {
  background: 'var(--brown-dark)',
  color: 'var(--cream)',
  padding: 'clamp(3px, 0.5vw, 7px) clamp(8px, 1.2vw, 18px)',
  fontSize: 'clamp(9px, 0.9vw, 12px)',
  fontWeight: 500,
  letterSpacing: '0.04em',
  whiteSpace: 'nowrap',
};

const boxLight = {
  background: 'var(--surface)',
  color: 'var(--brown-dark)',
  border: '1px solid var(--border)',
  padding: 'clamp(3px, 0.5vw, 7px) clamp(6px, 1vw, 14px)',
  fontSize: 'clamp(8px, 0.8vw, 11px)',
  fontWeight: 500,
  letterSpacing: '0.03em',
  whiteSpace: 'nowrap',
};

const spanLabel = {
  fontSize: 'clamp(7px, 0.7vw, 9px)',
  color: 'var(--brown-light)',
  marginTop: '2px',
};

const lineColor = 'var(--brown-muted)';
const stemH = 'clamp(5px, 0.9vh, 12px)';

function Stem() {
  return <div style={{ width: '1px', height: stemH, background: lineColor }} />;
}

function ManagerBox({ title, span }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={boxLight}>{title}</div>
      <div style={spanLabel}>{span}</div>
    </div>
  );
}

export default function Slide7Organizing() {
  const managers = [
{ title: 'HR Manager', span: '2 employees' },
{ title: 'Marketing Mgr', span: '3 employees', sub: 'Customer Service' },
{ title: 'Operations Mgr', span: '3 employees' },
{ title: 'Sales Manager', span: '4 employees' },
{ title: 'Production Mgr', span: '6 employees' },
{ title: 'Design Manager', span: '3 employees' },
  ];

  return (
    <div className="slide" style={{ padding: '2.5% 3.5%' }}>
      <span className="section-label">Structure &middot; Step Two</span>
      <h2 className="slide-title" style={{ fontSize: 'clamp(20px, 2.5vw, 36px)', marginBottom: 'clamp(6px, 1vh, 14px)' }}>
        Organizing
      </h2>

      <h3 className="col-heading" style={{ marginBottom: 'clamp(4px, 0.8vh, 12px)' }}>
        Organizational Chart
      </h3>

      {/* ── Org Chart ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'var(--font-sans)', marginBottom: 'clamp(6px, 1vh, 14px)' }}>

        {/* Tier 1: CEO */}
        <div style={boxDark}>CEO</div>

        <Stem />

        {/* Tier 2: CFO */}
        <div style={boxDark}>CFO</div>

        {/* Connector: 1 stem → H-bar spanning full width */}
        <Stem />
        <div style={{ width: '100%', height: '1px', background: lineColor }} />

        {/* Tier 3: 6 Manager stems + boxes */}
        <div style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'space-evenly',
          padding: '0 1%',
        }}>
          {managers.map((m) => (
            <div key={m.title} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Stem />
              <ManagerBox title={m.title} span={m.span} />
              {m.sub && (
                <>
                  <Stem />
                  <div style={{
                    ...boxLight,
                    borderStyle: 'dashed',
                    fontSize: 'clamp(7px, 0.7vw, 10px)',
                  }}>
                    {m.sub}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Centralization vs Decentralization ── */}
      <div style={{
        display: 'flex',
        gap: 'clamp(12px, 2vw, 24px)',
        borderTop: '1px solid var(--border)',
        paddingTop: 'clamp(6px, 1vh, 14px)',
      }}>
        <div style={{ flex: 1 }}>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(9px, 0.8vw, 11px)',
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            color: 'var(--brown-light)',
            display: 'block',
            marginBottom: '4px',
          }}>
            Centralized
          </span>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 1vw, 13px)',
            fontWeight: 300,
            color: 'var(--brown-medium)',
            lineHeight: 1.5,
          }}>
            Strategic decisions such as pricing, market expansion, and major partnerships flow through the CEO.
          </p>
        </div>
        <div style={{ flex: 1 }}>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(9px, 0.8vw, 11px)',
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            color: 'var(--brown-light)',
            display: 'block',
            marginBottom: '4px',
          }}>
            Decentralized
          </span>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 1vw, 13px)',
            fontWeight: 300,
            color: 'var(--brown-medium)',
            lineHeight: 1.5,
          }}>
            Day-to-day execution including client outreach, design choices, and material sourcing is delegated to team managers.
          </p>
        </div>
      </div>
    </div>
  );
}
