export default function Slide8Directing() {
  return (
    <div className="slide">
      <span className="section-label">Sales &middot; Step Three</span>
      <h2
        className="slide-title"
        style={{ fontSize: "clamp(24px, 3vw, 42px)", marginBottom: "clamp(20px, 3vh, 36px)" }}>
        Directing
      </h2>

      <div className="three-col">
        <div>
          <h3 className="col-heading">Decision-Making</h3>
          <div className="divider" />
          <p className="col-text">
            <strong>Democratic at the proposal stage:</strong> a sales representative reaches out to
            companies, identifies the decision-maker, and sells Confero&rsquo;s booth production
            services. The rep, designer, and client collaborate on booth requirements. Once signed,
            the Production Manager has <strong>full autonomy</strong> on execution. Strategy is
            shaped together; delivery is owned individually.
          </p>
        </div>

        <div>
          <h3 className="col-heading">Leadership Style</h3>
          <div className="divider" />
          <p className="col-text">
            <strong>Democratic with situational authority.</strong> The CEO mentors; managers
            decide. Every Monday briefing is an open floor; no rank in the room, only ideas. When a
            deadline is at risk, authority shifts to the person closest to the problem.
          </p>
        </div>

        <div>
          <h3 className="col-heading">Motivation</h3>
          <div className="divider" />
          <ul
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(12px, 1.15vw, 16px)",
              fontWeight: 300,
              color: "var(--brown-medium)",
              lineHeight: 1.9,
              paddingLeft: "1.2em",
              listStyle: "none",
            }}>
            {[
              "Commission based on closed deals for Sales",
              "Commission based on number of booths and their sizes for Operations",
            ].map((item, i) => (
              <li key={i} style={{ position: "relative", paddingLeft: "1.2em" }}>
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    color: "var(--accent)",
                    fontWeight: 500,
                  }}>
                  &#8226;
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
