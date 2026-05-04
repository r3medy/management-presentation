export default function Slide6Planning() {
  return (
    <div className="slide">
      <span className="section-label">Operations &middot; Step One</span>
      <h2
        className="slide-title"
        style={{ fontSize: "clamp(24px, 3vw, 42px)", marginBottom: "clamp(16px, 2.5vh, 32px)" }}>
        Planning
      </h2>

      <div className="two-col">
        <div>
          <h3 className="col-heading">Short-Term Goals</h3>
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
              "Identify 3 upcoming conferences per quarter in target industries",
              "Pull exhibitor lists within 72 hours of announcement",
              "Categorize companies based on booth size",
              "Hand off qualified leads from Operations to Sales within 5 business days",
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
        <div>
          <h3 className="col-heading">Long-Term Goals</h3>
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
              "Build a database of 500+ recurring exhibitors within 2 years",
              "Expand from regional to national conferences by Year 3",
              "Establish multi-city production hubs to reduce logistics costs",
              "Increase customer retention rate to 30%",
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

      <div
        style={{
          marginTop: "clamp(16px, 2.5vh, 32px)",
          paddingTop: "clamp(12px, 2vh, 24px)",
          borderTop: "1px solid var(--border)",
          display: "flex",
          gap: "clamp(16px, 3vw, 48px)",
        }}>
        <div>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(10px, 0.85vw, 12px)",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "var(--brown-light)",
            }}>
            Resources
          </span>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(12px, 1.1vw, 15px)",
              fontWeight: 300,
              color: "var(--brown-medium)",
              marginTop: "4px",
            }}>
            Industry databases, conference portals, CRM, operations analysts
          </p>
        </div>
        <div>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(10px, 0.85vw, 12px)",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "var(--brown-light)",
            }}>
            Action Plan
          </span>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(12px, 1.1vw, 15px)",
              fontWeight: 500,
              color: "var(--brown-dark)",
              marginTop: "4px",
            }}>
            Scan &rarr; Filter &rarr; Rank &rarr; Hand Off
          </p>
        </div>
      </div>
    </div>
  );
}
