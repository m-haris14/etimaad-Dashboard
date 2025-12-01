import React from "react";
import "./DashBox.css";

const DashBox = ({ text, icons, onclick }) => {
  return (
    <div
      className="w-30 h-18 bg-[#003366] rounded-lg flex justify-center items-center flex-col dashbox"
      onClick={onclick}
    >
      <p className="text-white">{icons}</p>
      <p className="text-white text-xs mt-2 text-center">{text}</p>
    </div>
  );
};

export default DashBox;
