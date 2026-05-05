export default function Slide4VisionMission() {
  return (
    <div className="slide">
      <span className="section-label">Vision, Mission &amp; Value</span>
      <div style={{ maxWidth: '72ch' }}>
        <div style={{ marginBottom: 'clamp(20px, 3vh, 40px)' }}>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 0.85vw, 12px)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--brown-light)',
            marginBottom: 'clamp(4px, 0.5vh, 8px)',
          }}>
            Vision
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(18px, 2.2vw, 28px)',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'var(--brown-dark)',
            lineHeight: 1.4,
          }}>
            &ldquo;To be the invisible architecture behind every moment an attendee stops, stares, and remembers.&rdquo;
          </p>
        </div>
        <div className="divider" style={{ margin: 'clamp(12px, 2vh, 24px) 0' }} />
        <div style={{ marginBottom: 'clamp(20px, 3vh, 40px)' }}>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 0.85vw, 12px)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--brown-light)',
            marginBottom: 'clamp(4px, 0.5vh, 8px)',
          }}>
            Mission
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(18px, 2.2vw, 28px)',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'var(--brown-dark)',
            lineHeight: 1.4,
          }}>
            &ldquo;From an empty floor plan to a finished stand, we handle every step between.&rdquo;
          </p>
        </div>
        <div className="divider" style={{ margin: 'clamp(12px, 2vh, 24px) 0' }} />
        <div>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 0.85vw, 12px)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--brown-light)',
            marginBottom: 'clamp(4px, 0.5vh, 8px)',
          }}>
            Value
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(18px, 2.2vw, 28px)',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'var(--brown-dark)',
            lineHeight: 1.4,
          }}>
            &ldquo;We believe in designing every solution around client needs and brand objectives.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}
