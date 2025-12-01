import React from "react";

const ReportBox = ({ text, icons, color, bdColor, number, textColor }) => {
  return (
    <div
      className="w-full h-26 rounded-lg flex justify-between items-center p-4"
      style={{
        backgroundColor: color,
        border: `2px solid ${bdColor}`,
      }}
    >
      <div className="w-full">
        <p className="mb-3">{text}</p>
        <p>{number}</p>
      </div>
      <div className="flex justify-center">
        <p style={{ color: textColor }}>{icons}</p>
      </div>
    </div>
  );
};

export default ReportBox;
