import React from "react";
import "./SideButton.css";

const SideButton = ({ text, icons, onClick, active }) => {
  return (
    <div className={`SideButton ${active ? "active" : ""}`} onClick={onClick}>
      <div className={`icons ${active ? "active" : ""}`}>{icons}</div>
      <p className={`sideText ${active ? "active" : ""}`}>{text}</p>
    </div>
  );
};

export default SideButton;
