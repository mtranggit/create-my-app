import React from "react";

export function Button({ children }: { children: React.ReactNode }) {
  return (
    <button
      style={{
        padding: "8px 16px",
        background: "#646cff",
        color: "white",
        borderRadius: 6,
        border: "none",
        cursor: "pointer"
      }}
    >
      {children}
    </button>
  );
}
