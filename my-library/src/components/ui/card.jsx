import React from "react";

export function Card({ children }) {
  return (
    <div className="border rounded-2xl shadow-sm p-4 bg-white">{children}</div>
  );
}
