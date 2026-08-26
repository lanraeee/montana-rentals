"use client";
const fleet = [
  {
    title: "Helicopter",
    sub: "Urban & Remote",
    desc: "Urban transfers, aerial tours and remote access — nimble, swift, and undeniably exclusive.",
    img: "https://images.unsplash.com/photo-1558597576-f1a962543f35?w=800&q=80",
  },
  {
    title: "Private Jet",
    sub: "Intercontinental",
    desc: "Long-haul in perfect silence — curated cabin experiences across every continent.",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
  },
  {
    title: "Superyacht",
    sub: "Ocean Bound",
    desc: "From the Mediterranean to the Caribbean — curated superyacht charters with full crew and concierge.",
    img: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80",
  },
  {
    title: "Prestige Cars",
    sub: "Ground Presence",
    desc: "Rolls-Royce, Bentley, Lamborghini — chauffeured or self-drive, always on demand.",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
  },
];

export default function Fleet() {
  return (
    <section
      id="fleet"
      style={{
        background: "#0B0A0E",
        padding: "120px 40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section header */}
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
            Curated Selection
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
            The Fleet
          </h2>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "2px",
          }}
        >
          {fleet.map((item) => (
            <div
              key={item.title}
              style={{
                position: "relative",
                overflow: "hidden",
                aspectRatio: "3/4",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const img = (e.currentTarget as HTMLDivElement).querySelector(".fleet-img") as HTMLDivElement;
                if (img) img.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                const img = (e.currentTarget as HTMLDivElement).querySelector(".fleet-img") as HTMLDivElement;
                if (img) img.style.transform = "scale(1)";
              }}
            >
              {/* Image */}
              <div
                className="fleet-img"
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url('${item.img}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transition: "transform 0.6s ease",
                  filter: "brightness(0.5)",
                }}
              />
              {/* Gradient */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(11,10,14,0.9) 0%, transparent 60%)",
                }}
              />
              {/* Content */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "32px",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#C9A465",
                    marginBottom: "8px",
                  }}
                >
                  {item.sub}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 300,
                    fontSize: "32px",
                    lineHeight: 1.1,
                    color: "#F5F0E8",
                    marginBottom: "12px",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 300,
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "rgba(245,240,232,0.65)",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
