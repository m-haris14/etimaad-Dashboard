import React from "react";
import "./payrollTile.css";

const PayrollTile = ({
  text,
  icon,
  description,
  brdrColor,
  color,
  onClick,
}) => {
  return (
    <div
      className="flex flex-col gap-4 justify-center items-center p-8 w-full h-full border border-t-4 rounded-2xl payrollTile"
      style={{
        borderColor: brdrColor,
      }}
      onClick={onClick}
    >
      <div
        className="flex justify-center items-center w-20 h-20 rounded-[50%]"
        style={{
          background: `linear-gradient(135deg, ${color}, ${brdrColor})`,
        }}
      >
        {icon}
      </div>
      <p className="text-center">{text}</p>
      <p className="text-center">{description}</p>
    </div>
  );
};

export default PayrollTile;
