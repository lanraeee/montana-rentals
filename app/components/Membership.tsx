"use client";
const tiers = [
  {
    name: "Silver",
    price: "$2,500",
    period: "per month",
    badge: null,
    features: [
      "✦  10 flight hours / month",
      "✦  Helicopter & prestige car access",
      "✦  24/7 concierge line",
      "✦  2 guest passes per month",
    ],
  },
  {
    name: "Gold",
    price: "$7,500",
    period: "per month",
    badge: "Most Popular",
    features: [
      "✦  30 flight hours / month",
      "✦  Full fleet: helicopter, jet & car",
      "✦  Dedicated travel planner",
      "✦  Superyacht day charters",
      "✦  5 guest passes per month",
    ],
  },
  {
    name: "Platinum",
    price: "$25,000",
    period: "per month",
    badge: null,
    features: [
      "✦  Unlimited flight hours",
      "✦  Entire fleet, worldwide",
      "✦  Exclusive route planning team",
      "✦  Unlimited guest access",
      "✦  Private terminal & customs priority",
    ],
  },
];

export default function Membership() {
  return (
    <section
      id="membership"
      style={{
        background: "#111018",
        padding: "120px 40px",
        borderTop: "1px solid rgba(245,240,232,0.06)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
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
            Exclusive Access
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: "clamp(48px, 6vw, 72px)",
              lineHeight: 1.1,
              color: "#F5F0E8",
              marginBottom: "24px",
            }}
          >
            The Membership
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "16px",
              lineHeight: 1.7,
              color: "rgba(245,240,232,0.65)",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Montana Members receive priority access, fixed hourly rates, and a dedicated travel team — 365 days a year.
          </p>
        </div>

        {/* Tier cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2px",
          }}
        >
          {tiers.map((tier) => (
            <div
              key={tier.name}
              style={{
                position: "relative",
                padding: "48px 40px",
                background: tier.badge ? "rgba(201,164,101,0.06)" : "rgba(245,240,232,0.02)",
                border: tier.badge ? "1px solid rgba(201,164,101,0.3)" : "1px solid rgba(245,240,232,0.08)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Badge */}
              {tier.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: "-1px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#C9A465",
                    color: "#0B0A0E",
                    fontFamily: "var(--font-sans)",
                    fontWeight: 500,
                    fontSize: "10px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    padding: "5px 16px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tier.badge}
                </div>
              )}

              {/* Tier name */}
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 300,
                  fontSize: "11px",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#C9A465",
                  marginBottom: "24px",
                }}
              >
                {tier.name}
              </p>

              {/* Price */}
              <div style={{ marginBottom: "32px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 300,
                    fontSize: "56px",
                    lineHeight: 1,
                    color: "#F5F0E8",
                  }}
                >
                  {tier.price}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "13px",
                    color: "rgba(245,240,232,0.4)",
                    marginLeft: "8px",
                  }}
                >
                  {tier.period}
                </span>
              </div>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "rgba(245,240,232,0.08)",
                  marginBottom: "32px",
                }}
              />

              {/* Features */}
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", flex: 1 }}>
                {tier.features.map((f) => (
                  <p
                    key={f}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 300,
                      fontSize: "13px",
                      lineHeight: 1.5,
                      color: "rgba(245,240,232,0.75)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {f}
                  </p>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#contact"
                style={{
                  display: "block",
                  textAlign: "center",
                  fontFamily: "var(--font-sans)",
                  fontWeight: 400,
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: tier.badge ? "#0B0A0E" : "#F5F0E8",
                  background: tier.badge ? "#C9A465" : "transparent",
                  border: tier.badge ? "none" : "1px solid rgba(245,240,232,0.3)",
                  padding: "14px 24px",
                  textDecoration: "none",
                  marginTop: "40px",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.opacity = "0.8")}
                onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.opacity = "1")}
              >
                Apply for Membership
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
