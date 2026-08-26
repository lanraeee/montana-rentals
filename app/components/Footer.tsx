"use client";
const links = [
  { label: "Fleet", href: "#fleet" },
  { label: "Membership", href: "#membership" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0B0A0E",
        borderTop: "1px solid rgba(245,240,232,0.08)",
        padding: "64px 40px 40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "40px",
            marginBottom: "64px",
          }}
        >
          {/* Brand */}
          <div style={{ maxWidth: "320px" }}>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontWeight: 300,
                fontSize: "20px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#F5F0E8",
                marginBottom: "16px",
              }}
            >
              Montana Rentals
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: "13px",
                lineHeight: 1.7,
                color: "rgba(245,240,232,0.4)",
              }}
            >
              Bespoke private aviation, superyacht charters and prestige car services — curated for those who expect nothing less than extraordinary.
            </p>
          </div>

          {/* Nav links */}
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 300,
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#C9A465",
                  marginBottom: "20px",
                }}
              >
                Navigation
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 300,
                      fontSize: "13px",
                      color: "rgba(245,240,232,0.5)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#F5F0E8")}
                    onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "rgba(245,240,232,0.5)")}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 300,
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#C9A465",
                  marginBottom: "20px",
                }}
              >
                Contact
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <a
                  href="tel:+1800MONTANA"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "13px",
                    color: "rgba(245,240,232,0.5)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#F5F0E8")}
                  onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "rgba(245,240,232,0.5)")}
                >
                  +1 800 MONTANA
                </a>
                <a
                  href="mailto:reservations@montanaaviation.com"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "13px",
                    color: "rgba(245,240,232,0.5)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#F5F0E8")}
                  onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "rgba(245,240,232,0.5)")}
                >
                  reservations@montanaaviation.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(245,240,232,0.06)",
            paddingTop: "32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "12px",
              color: "rgba(245,240,232,0.3)",
            }}
          >
            © 2026 Montana Rentals. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "12px",
              color: "rgba(245,240,232,0.3)",
            }}
          >
            Privacy Policy · Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
