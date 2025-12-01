import React, { useState } from "react";
import SalaryAdvance from "../../../Component/AdvanceAdjusment/salaryAdvance";
import LoanAdjustment from "../../../Component/AdvanceAdjusment/LoanAdjustment";

const AdvanceAdjustment = () => {
  const [activeTab, setActiveTab] = useState("salary"); // default tab

  return (
    <div className="p-3">
      <h2 className="text-xl font-semibold mb-4">Advance & Loan Adjustments</h2>

      {/* Tab Buttons */}
      <div className="flex w-[50%] gap-2 text-sm mb-6 rounded-xl bg-stone-100 p-2">
        <button
          className={`w-full px-2 rounded ${
            activeTab === "salary" ? "bg-blue-900 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("salary")}
        >
          Salary Advance
        </button>
        <button
          className={`w-full px-4 py-2 rounded ${
            activeTab === "loan" ? "bg-blue-900 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("loan")}
        >
          Loan Adjustment
        </button>
      </div>

      {/* Render the active tab */}
      <div>
        {activeTab === "salary" && <SalaryAdvance />}
        {activeTab === "loan" && <LoanAdjustment />}
      </div>
    </div>
  );
};

export default AdvanceAdjustment;
