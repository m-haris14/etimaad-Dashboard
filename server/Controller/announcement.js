import Announcement from "../Model/announcement.js";
import Department from "../Model/department.js";
import Employee from "../Model/employee.js";

// Add a new announcement
export const addAnnouncement = async (req, res) => {
  try {
    const {
      title,
      category,
      priority,
      author,
      content,
      mail,
      targetType,
      targetValue,
    } = req.body;

    if (!title || !author || !content || !targetType) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    let target = null;

    if (targetType === "department") {
      const dept = await Department.findById(targetValue);
      if (!dept)
        return res.status(400).json({ message: "Department not found" });
      target = dept._id;
    } else if (targetType === "employee") {
      const employees = await Employee.find({ _id: { $in: targetValue } });
      if (!employees || employees.length === 0)
        return res.status(400).json({ message: "Employee(s) not found" });
      target = targetValue;
    }

    const announcement = new Announcement({
      title,
      category,
      priority,
      author,
      content,
      mail,
      targetType,
      targetValue: target,
    });

    await announcement.save();
    res.status(201).json(announcement);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error adding announcement", error: err.message });
  }
};

export const getAnnouncement = async (req, res) => {
  try {
    const user = req.user || {};
    const userId = user._id ? String(user._id) : null;
    const userDeptId = user.department ? String(user.department) : null;

    const announcements = await Announcement.find().sort({ date: -1 }).lean();

    const populated = await Promise.all(
      announcements.map(async (ann) => {
        // Prepare display names without changing targetValue (for filtering)
        if (ann.targetType === "department" && ann.targetValue) {
          const dept = await Department.findById(ann.targetValue);
          ann.targetName = dept ? dept.name : "Unknown Department";
        } else if (
          ann.targetType === "employee" &&
          Array.isArray(ann.targetValue)
        ) {
          const employees = await Employee.find({
            _id: { $in: ann.targetValue },
          });
          ann.targetName = employees.map((e) => e.employeeName);
        }
        return ann;
      })
    );

    res.status(200).json(populated);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error fetching announcements", error: err.message });
  }
};

// Get single announcement
export const singleAnnouncement = async (req, res) => {
  try {
    const ann = await Announcement.findById(req.params.id).lean();
    if (!ann)
      return res.status(404).json({ message: "Announcement not found" });

    if (ann.targetType === "department" && ann.targetValue) {
      const dept = await Department.findById(ann.targetValue);
      ann.targetName = dept ? dept.name : "Unknown Department";
    } else if (
      ann.targetType === "employee" &&
      Array.isArray(ann.targetValue)
    ) {
      const employees = await Employee.find({ _id: { $in: ann.targetValue } });
      ann.targetName = employees.map((e) => e.employeeName);
    }

    res.status(200).json(ann);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error fetching announcement", error: err.message });
  }
};

// Update announcement
export const updateAnnouncement = async (req, res) => {
  try {
    const {
      title,
      category,
      priority,
      author,
      content,
      mail,
      targetType,
      targetValue,
    } = req.body;

    let target = null;
    if (targetType === "department") {
      const dept = await Department.findById(targetValue);
      if (!dept)
        return res.status(400).json({ message: "Department not found" });
      target = dept._id;
    } else if (targetType === "employee") {
      const employees = await Employee.find({ _id: { $in: targetValue } });
      if (!employees || employees.length === 0)
        return res.status(400).json({ message: "Employee(s) not found" });
      target = targetValue;
    }

    const updatedAnnouncement = await Announcement.findByIdAndUpdate(
      req.params.id,
      {
        title,
        category,
        priority,
        author,
        content,
        mail,
        targetType,
        targetValue: target,
      },
      { new: true }
    );

    if (!updatedAnnouncement)
      return res.status(404).json({ message: "Announcement not found" });

    res.status(200).json(updatedAnnouncement);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error updating announcement", error: err.message });
  }
};

// Delete announcement
export const deleteAnnouncement = async (req, res) => {
  try {
    const deletedAnnouncement = await Announcement.findByIdAndDelete(
      req.params.id
    );
    if (!deletedAnnouncement)
      return res.status(404).json({ message: "Announcement not found" });

    res.status(200).json({ message: "Announcement deleted successfully" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error deleting announcement", error: err.message });
  }
};
