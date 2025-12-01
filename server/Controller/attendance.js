import Attendance from "../Model/attendance.js";

// Helper to calculate hours
function calculateHours(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const diffMs = new Date(checkOut) - new Date(checkIn);
  return Number((diffMs / (1000 * 60 * 60)).toFixed(2));
}
export const addAttendance = async (req, res) => {
  try {
    const { employee, department, checkIn, checkOut, status, reason } =
      req.body;

    if (!employee)
      return res.status(400).json({ message: "Employee ID required" });

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    let record = await Attendance.findOne({
      employee,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    const calculateHours = (checkIn, checkOut) => {
      if (!checkIn || !checkOut) return 0;
      return Number(
        ((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60)).toFixed(2)
      );
    };

    if (record) {
      // Update checkOut if not set
      if (!record.checkOut && checkOut) {
        record.checkOut = new Date(checkOut);
        record.hours = calculateHours(record.checkIn, record.checkOut);
        await record.save();
        return res
          .status(200)
          .json({ message: "Check-out updated", attendance: record });
      }
      return res
        .status(400)
        .json({ message: "Employee already checked-in/out today" });
    }

    record = new Attendance({
      employee,
      department,
      checkIn: checkIn ? new Date(checkIn) : new Date(),
      checkOut: checkOut ? new Date(checkOut) : undefined,
      hours: checkOut ? calculateHours(checkIn, checkOut) : 0,
      status,
      reason,
      date: new Date(),
    });

    await record.save();
    res.status(201).json({ message: "Attendance saved", attendance: record });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error saving attendance", error: err.message });
  }
};

export const updateAttendance = async (req, res) => {
  try {
    const { checkOut, status, reason } = req.body;
    const record = await Attendance.findById(req.params.id);
    if (!record)
      return res.status(404).json({ message: "Attendance not found" });

    if (checkOut) record.checkOut = new Date(checkOut);
    if (status) record.status = status;
    if (reason) record.reason = reason;

    if (record.checkIn && record.checkOut) {
      record.hours = calculateHours(record.checkIn, record.checkOut);
    }

    await record.save();
    res.json({ message: "Attendance updated", attendance: record });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error updating attendance", error: err.message });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate({
        path: "employee",
        select: "employeeName employeeId department",
        populate: { path: "department", select: "name" },
      })
      .populate("department", "name")
      .sort({ date: -1 });
    res.json(records);
  } catch (err) {
    console.error("Attendance fetch error:", err);
    res
      .status(500)
      .json({ message: "Error fetching attendance", error: err.message });
  }
};

export const updateCheckOut = async (req, res) => {
  try {
    const { checkOut, status, reason } = req.body;
    const record = await Attendance.findById(req.params.id);
    if (!record)
      return res.status(404).json({ message: "Attendance not found" });

    if (checkOut) record.checkOut = new Date(checkOut);
    if (status) record.status = status;
    if (reason) record.reason = reason;

    if (record.checkIn && record.checkOut) {
      record.hours = Number(
        (
          (new Date(record.checkOut) - new Date(record.checkIn)) /
          (1000 * 60 * 60)
        ).toFixed(2)
      );
    }

    await record.save();
    res.json({ message: "Attendance updated", attendance: record });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating attendance", error: err.message });
  }
};

export const todaySingleEmployeeAttendance = async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const record = await Attendance.findOne({
      employeeId: req.params.employeeId,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    res.json(record || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching today's attendance" });
  }
};

export const todayAttendance = async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const records = await Attendance.find({
      date: { $gte: todayStart, $lte: todayEnd },
    })
      .populate({
        path: "employee",
        select: "employeeName department projectName",
        populate: { path: "department", select: "name" },
      })
      .sort({ date: -1 });

    const formattedRecords = records.map((rec) => {
      const emp = rec.employee || {};
      const deptName = emp.department?.name || "-";
      const projectName = emp.project?.projectName || emp.projectName || "-";

      // Calculate attendance percentage based on 8 hours/day
      const totalHours = 8;
      const attendedHours = rec.hours || 0;
      const attendancePercent = Math.min(
        Math.round((attendedHours / totalHours) * 100),
        100
      );

      return {
        ...rec.toObject(),
        employee: {
          employeeName: emp.employeeName || "-",
          department: { name: deptName },
          projectName,
          attendancePercent, // this matches your frontend
        },
        employeeStatus: rec.employeeStatus || "Inactive",
      };
    });

    res.json(formattedRecords);
  } catch (err) {
    console.error("Error fetching today's attendance:", err);
    res.status(500).json({
      message: "Error fetching today's attendance",
      error: err.message,
    });
  }
};

export const statusUpdate = async (req, res) => {
  try {
    const { status } = req.body;
    const record = await Attendance.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    record.employeeStatus = status; // save to DB
    await record.save();
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
};
