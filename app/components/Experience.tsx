const pillars = [
  {
    n: "01",
    title: "Unparalleled Access",
    desc: "One call connects you to a global fleet of helicopters, jets, superyachts and prestige vehicles — available 24 hours a day, 365 days a year.",
  },
  {
    n: "02",
    title: "White-Glove Service",
    desc: "A dedicated travel team curates every detail, from private terminal access and customs clearance to onboard catering and ground logistics.",
  },
  {
    n: "03",
    title: "Zero Friction",
    desc: "No negotiating rates, no hidden fees. Fixed membership pricing means your focus stays where it belongs — on the journey itself.",
  },
];

const steps = [
  {
    n: "01",
    title: "Join",
    desc: "Select the membership tier that fits your lifestyle. Onboarding takes less than 24 hours.",
  },
  {
    n: "02",
    title: "Request",
    desc: "Contact your dedicated travel concierge by phone, WhatsApp or email — any hour, any day.",
  },
  {
    n: "03",
    title: "Depart",
    desc: "Your aircraft, yacht or vehicle is confirmed and ready. We handle everything in between.",
  },
];

export default function Experience() {
  return (
    <>
      {/* Experience pillars */}
      <section
        id="experience"
        style={{
          background: "#111018",
          padding: "120px 40px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
              The Montana Difference
            </p>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontWeight: 300,
                fontSize: "clamp(48px, 6vw, 72px)",
                lineHeight: 1.1,
                color: "#F5F0E8",
              }}
            >
              The Experience
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2px",
            }}
          >
            {pillars.map((p) => (
              <div
                key={p.n}
                style={{
                  padding: "48px 40px",
                  background: "rgba(245,240,232,0.02)",
                  borderTop: "1px solid rgba(245,240,232,0.08)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    color: "#C9A465",
                    marginBottom: "24px",
                  }}
                >
                  {p.n}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 300,
                    fontSize: "28px",
                    lineHeight: 1.2,
                    color: "#F5F0E8",
                    marginBottom: "16px",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "14px",
                    lineHeight: 1.7,
                    color: "rgba(245,240,232,0.65)",
                  }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        style={{
          background: "#0B0A0E",
          padding: "120px 40px",
          borderTop: "1px solid rgba(245,240,232,0.06)",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "72px" }}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontWeight: 300,
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: 1.1,
                color: "#F5F0E8",
              }}
            >
              How It Works
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {steps.map((s, i) => (
              <div
                key={s.n}
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr",
                  gap: "32px",
                  padding: "40px 0",
                  borderBottom: i < steps.length - 1 ? "1px solid rgba(245,240,232,0.06)" : "none",
                  alignItems: "start",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    color: "#C9A465",
                    paddingTop: "6px",
                  }}
                >
                  {s.n}
                </p>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontWeight: 300,
                      fontSize: "32px",
                      color: "#F5F0E8",
                      marginBottom: "12px",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 300,
                      fontSize: "15px",
                      lineHeight: 1.7,
                      color: "rgba(245,240,232,0.65)",
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
