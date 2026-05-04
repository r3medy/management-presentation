export default function Slide2Opening() {
  return (
    <div className="slide" style={{ justifyContent: 'flex-start', paddingTop: '7%' }}>
      <span className="section-label">Introduction</span>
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
        Welcome.
      </p>
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(13px, 1.3vw, 18px)',
        fontWeight: 300,
        color: 'var(--brown-medium)',
        lineHeight: 1.75,
        maxWidth: '68ch',
        marginBottom: 'clamp(16px, 2.5vh, 28px)',
      }}>
        Today we explore Confero, a full-service exhibition booth production company. A booth is the physical display space a company rents at a trade show or exhibition to showcase its products and meet potential customers. Over the next few minutes we will walk through how this organization applies the four core functions of management: Planning, Organizing, Directing, and Controlling.
      </p>
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(13px, 1.3vw, 18px)',
        fontWeight: 300,
        color: 'var(--brown-medium)',
        lineHeight: 1.75,
        maxWidth: '68ch',
        marginBottom: 'clamp(16px, 2.5vh, 28px)',
      }}>
        Three teams, Operations, Sales, and Production, work together to carry an idea from an empty exhibition space to a finished booth on the show floor. Each team has a distinct role, and management is the practice that keeps them aligned.
      </p>
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(14px, 1.4vw, 20px)',
        fontWeight: 500,
        color: 'var(--brown-dark)',
        lineHeight: 1.6,
        maxWidth: '68ch',
      }}>
        Let us see how.
      </p>
    </div>
  );
}
