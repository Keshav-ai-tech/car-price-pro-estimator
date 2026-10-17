import React from "react";

/**
 * Compact sponsor-style badge: "Powered by Keshav Motors".
 * Dark pill, white text, subtle border + shadow. Rendered in the header
 * (desktop) or centred in the footer (tablet / mobile).
 */
const SponsorBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`sponsor-badge ${className}`}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      height: 30,
      padding: "0 12px",
      borderRadius: 999,
      background: "#0f0f0d",
      border: "1px solid rgba(255,255,255,0.16)",
      boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: "0.01em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      userSelect: "none",
      transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
    }}
    onMouseEnter={(e) => {
      const el = e.currentTarget;
      el.style.borderColor = "rgba(255,87,34,0.55)";
      el.style.boxShadow = "0 4px 14px rgba(0,0,0,0.26)";
      el.style.transform = "translateY(-1px)";
    }}
    onMouseLeave={(e) => {
      const el = e.currentTarget;
      el.style.borderColor = "rgba(255,255,255,0.16)";
      el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.18)";
      el.style.transform = "translateY(0)";
    }}
  >
    <span
      aria-hidden="true"
      style={{
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #FF5722, #FFA726)",
        flexShrink: 0,
      }}
    />
    <span style={{ color: "#9a9a9a", fontWeight: 400 }}>Powered by</span>{" "}
    <span style={{ color: "#ffffff", fontWeight: 600 }}>Keshav Motors</span>
  </span>
);

export default SponsorBadge;
