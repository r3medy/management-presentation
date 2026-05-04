export default function Slide4VisionMission() {
  return (
    <div className="slide">
      <span className="section-label">Vision &amp; Mission</span>
      <div style={{ maxWidth: '72ch' }}>
        <div style={{ marginBottom: 'clamp(32px, 5vh, 60px)' }}>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 0.85vw, 12px)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--brown-light)',
            marginBottom: 'clamp(8px, 1vh, 12px)',
          }}>
            Vision
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(20px, 2.4vw, 34px)',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'var(--brown-dark)',
            lineHeight: 1.45,
          }}>
            &ldquo;To be the invisible architecture behind every moment an attendee stops, stares, and remembers.&rdquo;
          </p>
        </div>
        <div className="divider" />
        <div style={{ marginTop: 'clamp(24px, 4vh, 48px)' }}>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(10px, 0.85vw, 12px)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: 'var(--brown-light)',
            marginBottom: 'clamp(8px, 1vh, 12px)',
          }}>
            Mission
          </p>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(20px, 2.4vw, 34px)',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'var(--brown-dark)',
            lineHeight: 1.45,
          }}>
            &ldquo;From an empty floor plan to a finished stand, we handle every step between.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}
