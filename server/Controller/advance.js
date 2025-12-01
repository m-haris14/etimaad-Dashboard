import Advance from "../Model/advance.js";

export const addAdvance = async (req, res) => {
  try {
    const advance = new Advance(req.body);
    await advance.save();
    res.status(201).json(advance);
  } catch (error) {
    res.status(400).json({ message: "Error creating advance record", error });
  }
};

export const getAdvance = async (req, res) => {
  try {
    const advances = await Advance.find().populate({
      path: "employeeId",
      select: "employeeName employeeId department",
      populate: {
        path: "department",
        select: "name",
      },
    });
    res.json(advances);
  } catch (error) {
    res.status(500).json({ message: "Error fetching advances", error });
  }
};

export const singleAdvance = async (req, res) => {
  try {
    const advances = await Advance.find({ employeeId: req.params.id }).populate(
      "employeeId"
    );
    res.json(advances);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching employee advances", error });
  }
};

export const deleteAdvance = async (req, res) => {
  try {
    const deletedAdvance = await Advance.findByIdAndDelete(req.params.id);
    if (!deletedAdvance) {
      return res.status(404).json({ message: "Advance not found" });
    }
    res.status(200).json({ message: "Advance deleted successfully" });
  } catch (error) {
    console.error("Error deleting advance:", error);
    res.status(500).json({ message: "Server error while deleting advance" });
  }
};
