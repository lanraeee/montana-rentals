const quotes = [
  {
    text: "The Platinum membership transformed how I travel. One call handles everything — from the superyacht in Monaco to ground transport in Dubai.",
    name: "James Whitfield",
    role: "Platinum Member · CEO, Meridian Capital",
  },
  {
    text: "Montana Rentals sets a standard I haven't found anywhere else. The team anticipates needs you haven't even thought of yet.",
    name: "Sophia Laurent",
    role: "Gold Member · Managing Director, W Group",
  },
];

export default function Testimonials() {
  return (
    <section
      style={{
        background: "#0B0A0E",
        padding: "120px 40px",
        borderTop: "1px solid rgba(245,240,232,0.06)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#C9A465",
              marginBottom: "16px",
            }}
          >
            Member Stories
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: "clamp(40px, 5vw, 64px)",
              lineHeight: 1.1,
              color: "#F5F0E8",
            }}
          >
            Trusted by the Few
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2px",
          }}
        >
          {quotes.map((q) => (
            <div
              key={q.name}
              style={{
                padding: "48px 48px 40px",
                background: "rgba(245,240,232,0.02)",
                border: "1px solid rgba(245,240,232,0.06)",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {/* Quote mark */}
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "64px",
                  lineHeight: 1,
                  color: "#C9A465",
                  opacity: 0.5,
                  display: "block",
                  marginBottom: "-8px",
                }}
              >
                &ldquo;
              </span>

              {/* Quote text */}
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontWeight: 300,
                  fontSize: "20px",
                  lineHeight: 1.65,
                  color: "#F5F0E8",
                  fontStyle: "italic",
                  flex: 1,
                }}
              >
                {q.text}
              </p>

              {/* Attribution */}
              <div style={{ borderTop: "1px solid rgba(245,240,232,0.08)", paddingTop: "24px" }}>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 400,
                    fontSize: "13px",
                    color: "#F5F0E8",
                    marginBottom: "4px",
                  }}
                >
                  {q.name}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "12px",
                    color: "rgba(245,240,232,0.4)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {q.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
