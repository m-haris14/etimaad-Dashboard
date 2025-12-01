import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const AttendanceCalendarModal = ({ employee, attendanceRecords, onClose }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const getRecord = (date) => {
    return attendanceRecords.find(
      (att) =>
        att.employee?._id === employee?._id &&
        new Date(att.date).toDateString() === date.toDateString()
    );
  };

  const getTileStyle = ({ date }) => {
    const record = getRecord(date);

    // Highlight today (Only if no record color applies)
    const isToday = new Date().toDateString() === new Date(date).toDateString();

    let style = {
      borderRadius: "8px",
      fontWeight: "bold",
      transition: "0.2s",
    };

    if (record) {
      if (record.status === "Present") {
        style.backgroundColor = "#B7F3B7"; // light green
        style.color = "#0A6B0A";
      } else if (record.status === "Late") {
        style.backgroundColor = "#FFE79B"; // light yellow
        style.color = "#8E7400";
      } else if (record.status === "Absent") {
        style.backgroundColor = "#FFB3B3"; // light red
        style.color = "#8B0000";
      }
    } else if (isToday) {
      style.border = "2px solid #1D4ED8"; // Blue border highlight
    }

    return style;
  };

  const selectedRecord = selectedDate ? getRecord(selectedDate) : null;

  if (!employee) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="flex flex-col items-center bg-white border border-blue-900 p-5 rounded-xl shadow-xl w-[420px]">
        <div className="w-full flex justify-between">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">
            📅 Attendance Calendar
          </h2>
          <p className="text-center cursor-pointer" onClick={onClose}>
            X
          </p>
        </div>

        <p className="text-sm mb-4 text-gray-600">
          Employee: <strong>{employee.employeeName}</strong>
        </p>

        <Calendar
          onClickDay={(date) => setSelectedDate(date)}
          tileStyle={getTileStyle}
          tileContent={({ date }) => {
            const record = getRecord(date);
            return record ? (
              <span
                className={`block text-[10px] font-semibold text-center mt-1 ${
                  record.status === "Present"
                    ? "text-green-400"
                    : record.status === "Late"
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {record.status}
              </span>
            ) : null;
          }}
          className="rounded-lg shadow-md border"
        />

        {/* Selected Details */}
        {selectedDate && (
          <div className="w-full mt-4 p-3 border rounded bg-gray-100">
            <p className="font-semibold text-gray-800">
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "short",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>

            {selectedRecord ? (
              <div className="w-full">
                <p className="mt-2 text-sm text-center mb-3">
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      selectedRecord.status === "Present"
                        ? "text-green-700"
                        : selectedRecord.status === "Late"
                        ? "text-yellow-700"
                        : "text-red-700"
                    }
                  >
                    {selectedRecord.status}
                  </span>
                </p>
                <div className="flex justify-around">
                  <p className="text-sm">
                    <strong>Check In:</strong>{" "}
                    {selectedRecord.checkIn
                      ? new Date(selectedRecord.checkIn).toLocaleTimeString(
                          [],
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )
                      : "—"}
                  </p>

                  <p className="text-sm">
                    <strong>Check Out:</strong>{" "}
                    {selectedRecord.checkOut
                      ? new Date(selectedRecord.checkOut).toLocaleTimeString(
                          [],
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )
                      : "—"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No attendance record.</p>
            )}
          </div>
        )}

        {/* Legend */}
        <div className="flex w-full justify-around text-xs text-gray-700 mt-4">
          <span className="flex items-center gap-1">🟩 Present</span>
          <span className="flex items-center gap-1">🟨 Late</span>
          <span className="flex items-center gap-1">🟥 Absent</span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCalendarModal;
