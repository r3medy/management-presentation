export default function Slide2Names() {
  const students = [
    { name: 'Yousef Adel Abbas', id: '20245088' },
    { name: 'Mohanad Tamer Abdel-Hameed', id: '20245081' },
    { name: 'Mohamed Shaaban Hosny', id: '20245070' },
    { name: 'Mohamed Walid Mohamed Abdel-Magied', id: '20245073' },
    { name: 'Ali Ragab Abdel-Mawgoud', id: '20245048' },
  ];

  return (
    <div className="slide slide-centered">
      <span className="section-label">Presented by</span>
      <h2 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(22px, 2.8vw, 40px)',
        fontWeight: 700,
        color: 'var(--brown-dark)',
        marginBottom: 'clamp(24px, 3.5vh, 48px)',
        letterSpacing: '0.01em',
      }}>
        Confero<br />
        <span style={{
          fontSize: 'clamp(14px, 1.6vw, 24px)',
          fontWeight: 400,
          fontStyle: 'italic',
          color: 'var(--brown-medium)',
        }}>
          A Management Case Study
        </span>
      </h2>

      <div className="divider centered" style={{ marginBottom: 'clamp(20px, 3vh, 36px)' }} />

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(10px, 1.6vh, 20px)',
        alignItems: 'center',
      }}>
        {students.map((s) => (
          <div key={s.id} style={{
            display: 'flex',
            gap: 'clamp(12px, 2vw, 32px)',
            alignItems: 'baseline',
            fontFamily: 'var(--font-sans)',
          }}>
            <span style={{
              fontSize: 'clamp(14px, 1.4vw, 20px)',
              fontWeight: 400,
              color: 'var(--brown-dark)',
              minWidth: 'clamp(200px, 28vw, 380px)',
              textAlign: 'right',
            }}>
              {s.name}
            </span>
            <span style={{
              fontSize: 'clamp(12px, 1.2vw, 17px)',
              fontWeight: 300,
              color: 'var(--brown-light)',
              letterSpacing: '0.04em',
            }}>
              {s.id}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
