import React from "react";

const TotalPayrollBox = ({ text, number, currency, border }) => {
  return (
    <div
      className="w-full border border-l-4 rounded-2xl flex flex-col gap-5 p-3"
      style={{
        borderColor: border,
      }}
    >
      <div>{text}</div>
      <div>
        {currency} {number}
      </div>
    </div>
  );
};

export default TotalPayrollBox;
