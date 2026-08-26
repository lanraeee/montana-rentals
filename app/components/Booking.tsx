"use client";
import { useState } from "react";

const services = ["Helicopter Charter", "Private Jet", "Superyacht", "Prestige Car", "Membership Enquiry"];

export default function Booking() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // In production wire to an API route or form service
    await new Promise((r) => setTimeout(r, 600));
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(245,240,232,0.04)",
    border: "1px solid rgba(245,240,232,0.12)",
    color: "#F5F0E8",
    fontFamily: "var(--font-sans)",
    fontWeight: 300,
    fontSize: "14px",
    padding: "14px 16px",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-sans)",
    fontWeight: 300,
    fontSize: "10px",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "rgba(245,240,232,0.5)",
    marginBottom: "8px",
  };

  return (
    <section
      id="contact"
      style={{
        background: "#111018",
        padding: "120px 40px",
        borderTop: "1px solid rgba(245,240,232,0.06)",
      }}
    >
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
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
            Reserve Your Experience
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 300,
              fontSize: "clamp(40px, 5vw, 64px)",
              lineHeight: 1.1,
              color: "#F5F0E8",
              marginBottom: "20px",
            }}
          >
            Begin Your Journey
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 300,
              fontSize: "15px",
              lineHeight: 1.7,
              color: "rgba(245,240,232,0.55)",
            }}
          >
            Our team responds within 2 hours. For immediate assistance call{" "}
            <a href="tel:+1800MONTANA" style={{ color: "#C9A465", textDecoration: "none" }}>
              +1 800 MONTANA
            </a>
            .
          </p>
        </div>

        {sent ? (
          <div
            style={{
              textAlign: "center",
              padding: "64px 40px",
              border: "1px solid rgba(201,164,101,0.3)",
              background: "rgba(201,164,101,0.04)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontWeight: 300,
                fontSize: "32px",
                color: "#F5F0E8",
                marginBottom: "16px",
              }}
            >
              Thank You
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 300,
                fontSize: "14px",
                color: "rgba(245,240,232,0.6)",
              }}
            >
              Your enquiry has been received. A member of our team will be in touch shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  required
                  type="text"
                  placeholder="James Whitfield"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(201,164,101,0.5)")}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(245,240,232,0.12)")}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  required
                  type="email"
                  placeholder="james@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(201,164,101,0.5)")}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(245,240,232,0.12)")}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label style={labelStyle}>Phone</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(201,164,101,0.5)")}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(245,240,232,0.12)")}
                />
              </div>
              <div>
                <label style={labelStyle}>Service</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
                  onFocus={(e) => ((e.target as HTMLSelectElement).style.borderColor = "rgba(201,164,101,0.5)")}
                  onBlur={(e) => ((e.target as HTMLSelectElement).style.borderColor = "rgba(245,240,232,0.12)")}
                >
                  <option value="" style={{ background: "#111018" }}>Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s} style={{ background: "#111018" }}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                rows={5}
                placeholder="Tell us about your journey..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "rgba(201,164,101,0.5)")}
                onBlur={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "rgba(245,240,232,0.12)")}
              />
            </div>

            <button
              type="submit"
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                fontSize: "11px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#0B0A0E",
                background: "#C9A465",
                border: "none",
                padding: "16px 40px",
                cursor: "pointer",
                transition: "opacity 0.2s",
                alignSelf: "center",
                marginTop: "8px",
              }}
              onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.opacity = "0.85")}
              onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.opacity = "1")}
            >
              Submit Enquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
