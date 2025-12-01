import React from "react";

const DataBox = ({ text, icons, color, bdColor, number, textColor }) => {
  return (
    <div
      className="w-36 h-22 rounded-lg flex justify-center items-center gap-4 p-4"
      style={{
        backgroundColor: color,
        border: `2px solid ${bdColor}`,
      }}
    >
      <div>
        <p className="text-sm">{text}</p>
        <p>{number}</p>
      </div>
      <div>
        <p style={{ color: textColor }}>{icons}</p>
      </div>
    </div>
  );
};

export default DataBox;
