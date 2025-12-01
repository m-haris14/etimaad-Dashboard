import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Layout/AuthContext";
import { FaRegClock } from "react-icons/fa6";
import { FaRegCheckCircle } from "react-icons/fa";
import EmpDashBox from "../../../Component/EmployeeDashboard/EmpDashBox";
import LeaveSlider from "../../../Component/EmployeeDashboard/LeaveSlider";
import AnnouncementBox from "../../../Component/EmployeeDashboard/AnnouncementBox";
import AttendanceGraph from "../../../Component/EmployeeDashboard/AttendenceGraph";

const EmployeeDashboard = () => {
  const { user } = useContext(AuthContext);
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      // Live Time
      const formattedTime = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

      // Formatted Date
      const formattedDate = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      setTime(formattedTime);
      setDate(formattedDate);
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-2">
      <div className="mb-6">
        <p className="text-3xl">
          Welcome back,{" "}
          {user?.name
            ? user.name.charAt(0).toUpperCase() +
              user.name.slice(1).toLowerCase()
            : ""}
        </p>
        <p className="text-md text-gray-500">
          Here's your employee overview for this month
        </p>
      </div>
      <div className="rounded-lg bg-white p-6 mb-6 shadow">
        <div className="flex gap-4 mb-10 pl-4">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex justify-center items-center">
            <FaRegClock size={18} color="blue" />
          </div>
          <div className="flex justify-center items-center">
            My Attendence Today
          </div>
        </div>
        <div className="flex">
          <div className="w-full flex flex-col gap-8">
            <div className="flex justify-between bg-blue-100 p-6 rounded-xl">
              <div>
                <div className="text-stone-600">Current Date</div>
                <div className="text-lg">{date}</div>
              </div>
              <div>
                <div className="text-stone-600">Current Time</div>
                <div className="text-lg">{time}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl w-full border border-stone-300 p-4 flex flex-col gap-2">
                <div className="text-stone-600">Check In</div>
                <div className="text-stone-400">Not checked In</div>
              </div>
              <div className="rounded-xl w-full border border-stone-300 p-4 flex flex-col gap-2">
                <div className="text-stone-600">Check Out</div>
                <div className="text-stone-400">Not checked Out</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="w-full text-white rounded-xl bg-blue-600 p-2">
                Check In
              </button>
              <button className="w-full text-white rounded-xl bg-red-600 p-2">
                Check out
              </button>
            </div>
            <div className="flex justify-between p-4 rounded-2xl border border-green-500 bg-green-50">
              <div className="flex items-center gap-2">
                <p className="text-green-600">
                  <FaRegCheckCircle size={20} />
                </p>
                <p className="text-green-900">Status: Present</p>
              </div>
              <div>
                <div>Total Hours Worked</div>
                <div className="text-end">0.0 Hours</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-100 ml-4 w-[50%] p-3 rounded-lg flex flex-col gap-6">
            <p className="">HR Announcements</p>
            <div className="h-84 overflow-y-auto">
              <AnnouncementBox />
              <AnnouncementBox />
              <AnnouncementBox />
              <AnnouncementBox />
              <AnnouncementBox />
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-4 mb-6">
        <EmpDashBox
          icon={<FaRegClock size={20} />}
          bgcolor="bg-blue-50 text-blue-700"
          text="Attandence"
          data="95%"
        />
        <EmpDashBox
          icon={<FaRegClock size={20} />}
          bgcolor="bg-purple-50 text-purple-700"
          text="Leaves Remaining"
          data="24 Days"
        />
        <EmpDashBox
          icon={<FaRegClock size={20} />}
          bgcolor="bg-green-50 text-green-700"
          text="Pay Roll Status"
          data="October"
        />
        <EmpDashBox
          icon={<FaRegClock size={20} />}
          bgcolor="bg-orange-50 text-orange-700"
          text="Next Salary Date"
          data="Oct 31, 2025"
        />
      </div>
      <div className="flex gap-6 w-full mb-6">
        <div className="rounded-lg w-[200%] bg-white pb-4 shadow">
          <div className="font-semibold text-lg p-5">Attandence Trend</div>
          <div className="mt-6">
            <AttendanceGraph />
          </div>
        </div>
        <div className="flex flex-col gap-5 w-full rounded-lg bg-white p-6 shadow">
          <p className="font-semibold text-lg">Leave Summary</p>
          <div>
            <LeaveSlider maxleave={20} value={8} text="Annual Leave" />
            <LeaveSlider maxleave={10} value={3} text="Sick Leave" />
            <LeaveSlider maxleave={5} value={1} text="Personal Leave" />
          </div>
        </div>
      </div>
      <div className="w-[50%] rounded-lg bg-white p-6 shadow">
        <p className="text-lg font-semibold">Payroll Summary</p>
        <div>
          <div className="flex justify-between mt-7">
            <div>Gross Salary</div>
            <div>PKR. 38761247</div>
          </div>
          <div className="flex justify-between mt-7">
            <div>Deduction</div>
            <div className="text-red-500">-PKR. 38761247</div>
          </div>
          <div className="flex justify-between mt-7">
            <div>Bonuses</div>
            <div className="text-green-500">+PKR. 38761247</div>
          </div>
          <div className="flex justify-between mt-7">
            <div>Net Salary</div>
            <div className="text-blue-500">PKR. 38761247</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
