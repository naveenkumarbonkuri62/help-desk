import React from "react";

function getStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score === 0) return { text: "Too Short", color: "#ccc" };
  if (score === 1) return { text: "Weak", color: "#f44336" };
  if (score === 2) return { text: "Medium", color: "#ff9800" };
  if (score === 3) return { text: "Strong", color: "#2196f3" };
  return { text: "Very Strong", color: "#4caf50" };
}

export default function PasswordStrengthIndicator({ password }) {
  const strength = getStrength(password);

  return (
    <div style={{ margin: "0.5rem 0" }}>
      <div style={{
        height: "8px",
        width: "100%",
        background: "#eee",
        borderRadius: "4px",
        overflow: "hidden"
      }}>
        <div style={{
          height: "100%",
          width: `${(strength.text === "Too Short" ? 0 : (["Weak","Medium","Strong","Very Strong"].indexOf(strength.text) + 1) / 4) * 100}%`,
          background: strength.color,
          transition: "width 0.5s"
        }} />
      </div>
      <span style={{ fontSize: "0.9rem", color: strength.color, fontWeight: "bold" }}>
        {strength.text}
      </span>
    </div>
  );
}
