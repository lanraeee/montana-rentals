"use client";
import { useState, useEffect } from "react";

const links = ["Fleet", "Membership", "Experience", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "0 40px",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.4s, border-color 0.4s",
        background: scrolled ? "rgba(11,10,14,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,240,232,0.08)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 300,
          fontSize: "18px",
          letterSpacing: "0.18em",
          color: "#F5F0E8",
          textDecoration: "none",
          textTransform: "uppercase",
        }}
      >
        Montana Rentals
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex" style={{ gap: "40px", alignItems: "center" }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "12px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(245,240,232,0.65)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#F5F0E8")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "rgba(245,240,232,0.65)")}
          >
            {l}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 400,
            fontSize: "11px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#0B0A0E",
            background: "#C9A465",
            padding: "10px 24px",
            textDecoration: "none",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.opacity = "0.85")}
          onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.opacity = "1")}
        >
          Book Now
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden"
        onClick={() => setOpen(!open)}
        style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
        aria-label="Toggle menu"
      >
        <div style={{ width: "22px", display: "flex", flexDirection: "column", gap: "5px" }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                height: "1px",
                background: "#F5F0E8",
                transition: "transform 0.2s, opacity 0.2s",
                transformOrigin: "center",
                transform:
                  i === 0 && open ? "translateY(6px) rotate(45deg)" :
                  i === 2 && open ? "translateY(-6px) rotate(-45deg)" : "none",
                opacity: i === 1 && open ? 0 : 1,
              }}
            />
          ))}
        </div>
      </button>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: "72px",
            left: 0,
            right: 0,
            background: "rgba(11,10,14,0.97)",
            borderBottom: "1px solid rgba(245,240,232,0.1)",
            padding: "32px 40px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: "13px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(245,240,232,0.75)",
                textDecoration: "none",
              }}
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 400,
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#0B0A0E",
              background: "#C9A465",
              padding: "12px 24px",
              textDecoration: "none",
              textAlign: "center",
              marginTop: "8px",
            }}
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}
