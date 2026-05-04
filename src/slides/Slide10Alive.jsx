export default function Slide10Alive() {
  return (
    <div className="slide">
      <span className="section-label">Conclusion</span>

      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(14px, 1.5vw, 20px)',
        fontStyle: 'italic',
        fontWeight: 400,
        color: 'var(--brown-medium)',
        lineHeight: 1.7,
        maxWidth: '68ch',
        marginBottom: 'clamp(16px, 3vh, 32px)',
      }}>
        Bringing it together.
      </p>

      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(14px, 1.4vw, 20px)',
        fontWeight: 300,
        color: 'var(--brown-medium)',
        lineHeight: 1.75,
        maxWidth: '68ch',
        marginBottom: 'clamp(20px, 3vh, 40px)',
      }}>
        We have seen how Confero applies the four functions of management across its Operations, Sales, and Production teams. Each function builds on the one before it, and together they carry a booth from an abstract idea to a physical presence on the exhibition floor.
      </p>

      <div style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: 'clamp(16px, 2.5vh, 28px) 0',
        marginBottom: 'clamp(16px, 2.5vh, 32px)',
        maxWidth: '68ch',
      }}>
        {[
          'Planning locates the opportunity.',
          'Organizing structures the response.',
          'Directing leads the execution.',
          'Controlling ensures the result.',
        ].map((line, i) => (
          <p key={i} style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(12px, 1.2vw, 16px)',
            fontWeight: 500,
            color: 'var(--brown-dark)',
            lineHeight: 1.8,
            letterSpacing: '0.02em',
          }}>
            {line}
          </p>
        ))}
      </div>

      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(14px, 1.4vw, 19px)',
        fontStyle: 'italic',
        fontWeight: 500,
        color: 'var(--brown-dark)',
        lineHeight: 1.6,
        maxWidth: '68ch',
      }}>
        Thank you for listening.
      </p>
    </div>
  );
}
