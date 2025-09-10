import React from "react";

export function Input(props) {
  return (
    <input
      {...props}
      className={`w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none ${
        props.className || ""
      }`}
    />
  );
}
