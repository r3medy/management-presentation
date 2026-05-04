export default function Slide1Title() {
  return (
    <div className="slide slide-centered">
      <div style={{ marginBottom: 'clamp(16px, 2.5vh, 32px)' }}>
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(10px, 0.9vw, 12px)',
          textTransform: 'uppercase',
          letterSpacing: '0.22em',
          color: 'var(--brown-light)',
        }}>
          A Fundamentals of Management Case Study
        </span>
      </div>
      <h1 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(56px, 7vw, 110px)',
        fontWeight: 800,
        color: 'var(--brown-dark)',
        letterSpacing: '0.02em',
        lineHeight: 1,
        marginBottom: 'clamp(8px, 1.5vh, 16px)',
      }}>
        CONFERO
      </h1>
      <div className="divider centered" />
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(18px, 2vw, 28px)',
        fontStyle: 'italic',
        fontWeight: 400,
        color: 'var(--brown-medium)',
        letterSpacing: '0.01em',
      }}>
        Where Brands Take the Stage
      </p>
    </div>
  );
}
