import React from "react";

const EmpPayrollBox = ({ icon, text, salary, currency, color }) => {
  return (
    <div className="w-full rounded-xl p-6 flex flex-col gap-9 shadow">
      <div className="flex">
        <span className={`flex rounded-lg p-2 ${color}`}>{icon}</span>
      </div>
      <div>{text}</div>
      <div>
        {currency}
        {salary}
      </div>
    </div>
  );
};

export default EmpPayrollBox;
