import { useState, useEffect } from "react";

const LeaveSlider = ({ maxleave = 20, value = 0, text = "Leave" }) => {
  const [leave, setLeave] = useState(value);

  useEffect(() => {
    if (value > maxleave) setLeave(maxleave);
    else setLeave(value);
  }, [value, maxleave]);

  return (
    <div className="mt-4">
      <div className="flex justify-between">
        <p className="font-medium">{text}</p>
        <p className="font-semibold">
          {leave}/{maxleave}
        </p>
      </div>

      {/* Range Slider - Read Only */}
      <input
        type="range"
        min="0"
        max={maxleave}
        value={leave}
        readOnly
        onChange={() => {}} // prevent editing in React
        className="w-full mt-2 cursor-default pointer-events-none accent-black"
      />
    </div>
  );
};

export default LeaveSlider;
