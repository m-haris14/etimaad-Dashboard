import Leave from "../Model/leave.js";

export const getLeave = async (req, res) => {
  try {
    const leaves = await Leave.find().populate("employee");

    const formattedLeaves = leaves.map((lv) => ({
      _id: lv._id,
      employee: lv.employee._id,
      employeeName: lv.employee.employeeName,
      department: lv.employee.department,
      leaveType: lv.leaveType,
      fromDate: lv.fromDate,
      toDate: lv.toDate,
      status: lv.status,
      rejectReason: lv.rejectReason,
      duration:
        Math.ceil(
          (new Date(lv.toDate) - new Date(lv.fromDate)) / (1000 * 60 * 60 * 24)
        ) + 1,
    }));

    res.status(200).json(formattedLeaves);
  } catch (error) {
    res.status(500).json({ message: "Error fetching leave records", error });
  }
};

export const addLeave = async (req, res) => {
  try {
    const newLeave = new Leave(req.body);
    const savedLeave = await newLeave.save();
    res.status(201).json(savedLeave);
  } catch (error) {
    res.status(400).json({ message: "Error creating leave record", error });
  }
};

export const leaveStatusUpdate = async (req, res) => {
  try {
    const updatedLeave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, rejectReason: req.body.rejectReason },
      { new: true }
    );
    if (!updatedLeave) {
      return res.status(404).json({ message: "Leave record not found" });
    }
    res.status(200).json(updatedLeave);
  } catch (error) {
    res.status(400).json({ message: "Error updating leave record", error });
  }
};
