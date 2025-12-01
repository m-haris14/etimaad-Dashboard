import React, { useState, useEffect } from "react";
import { CiCalendar } from "react-icons/ci";

const WorkingDaysCalculator = ({ onDaysChange }) => {
  const [month, setMonth] = useState("January");
  const [year, setYear] = useState(new Date().getFullYear());
  const [totalDays, setTotalDays] = useState(0);

  const calculateWorkingDays = (month, year) => {
    if (month === "All" || year === "All") return 0;
    const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
    const date = new Date(year, monthIndex, 1);
    let count = 0;
    while (date.getMonth() === monthIndex) {
      if (date.getDay() !== 0) count++; // exclude Sundays
      date.setDate(date.getDate() + 1);
    }
    return count;
  };

  useEffect(() => {
    const days =
      month !== "All" && year !== "All" ? calculateWorkingDays(month, year) : 0;
    setTotalDays(days);
    if (onDaysChange) onDaysChange(days); // 👈 send value to parent
  }, [month, year]);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const years = Array.from(
    { length: 5 },
    (_, i) => new Date().getFullYear() - i
  );

  return (
    <div className="flex justify-center border border-t-4 border-lime-700 rounded-2xl mt-5">
      <form className="flex justify-center items-center gap-4 p-4 w-[80%] bg-white ">
        <div className="flex w-full text-sm flex-col gap-1">
          <label htmlFor="month" className="font-semibold">
            Select Month
          </label>
          <select
            id="month"
            className="border bg-stone-100 rounded-lg h-9 text-sm px-2"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="flex w-full text-sm flex-col gap-1">
          <label htmlFor="year" className="font-semibold">
            Select Year
          </label>
          <select
            id="year"
            className="border bg-stone-100 rounded-lg h-9 text-sm px-2"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="flex h-16 w-98 bg-green-700 rounded-lg gap-2 p-2 text-white">
          <div className="flex justify-center items-center">
            <CiCalendar size={30} color="white" stroke={2} />
          </div>
          <div className="flex justify-center items-start flex-col">
            <div className="text-xs opacity-80">Total Working Days</div>
            <div className="text-lg font-semibold">
              {totalDays ? `${totalDays} Days` : "--"}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default WorkingDaysCalculator;
