import React from "react";

const EmpDashBox = ({ icon, bgcolor, text, data }) => {
  return (
    <div className="w-full flex flex-col gap-8 rounded-lg bg-white p-4 shadow">
      <div className="flex justify-between">
        <div className={`rounded-xl p-3 ${bgcolor}`}>{icon}</div>
        <div>
          <p className={`rounded-lg p-1 text-xs ${bgcolor}`}>Excellent</p>
        </div>
      </div>
      <div className="">{text}</div>
      <div>{data}</div>
    </div>
  );
};

export default EmpDashBox;
