export default function Slide3WhoIsConfero() {
  return (
    <div className="slide">
      <span className="section-label">The Organization</span>
      <h2 className="slide-title" style={{ marginBottom: 'clamp(8px, 1vh, 12px)' }}>
        Confero
      </h2>
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(14px, 1.4vw, 19px)',
        fontStyle: 'italic',
        color: 'var(--brown-muted)',
        marginBottom: 'clamp(20px, 3vh, 40px)',
      }}>
        From the Latin <em>&ldquo;to bring together.&rdquo;</em>
      </p>
      <p className="slide-body" style={{ marginBottom: 'clamp(24px, 3.5vh, 48px)', maxWidth: '68ch' }}>
        We are an end-to-end exhibition booth production company. <strong>Three teams. One promise.</strong> From scouting conferences to standing on the show floor, we do not outsource the difficult parts. We <strong>are</strong> the difficult parts.
      </p>
      <div className="three-col">
        <div>
          <h3 className="col-heading">Operations</h3>
          <div className="divider" />
          <p className="col-text">
            Locates upcoming conferences. Pulls dates and attendee lists. Ranks companies by fit.
          </p>
        </div>
        <div>
          <h3 className="col-heading">Sales</h3>
          <div className="divider" />
          <p className="col-text">
            Reaches decision-makers. Schedules meetings. Captures every design requirement.
          </p>
        </div>
        <div>
          <h3 className="col-heading">Production</h3>
          <div className="divider" />
          <p className="col-text">
            Transforms virtual designs into physical booths. Delivers on time, on brand.
          </p>
        </div>
      </div>
    </div>
  );
}
