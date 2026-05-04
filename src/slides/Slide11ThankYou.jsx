export default function Slide11ThankYou() {
  return (
    <div className="slide slide-centered">
      <h1 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(40px, 5vw, 80px)',
        fontWeight: 700,
        color: 'var(--brown-dark)',
        letterSpacing: '0.01em',
        marginBottom: 'clamp(8px, 1.5vh, 16px)',
      }}>
        Thank You.
      </h1>
      <div className="divider centered" />
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(20px, 2.4vw, 34px)',
        fontStyle: 'italic',
        fontWeight: 400,
        color: 'var(--brown-medium)',
        letterSpacing: '0.01em',
      }}>
        Questions?
      </p>
    </div>
  );
}
