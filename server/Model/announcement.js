import mongoose from "mongoose";
const Schema = mongoose.Schema;

const AnnouncementSchema = new Schema({
  title: { type: String, required: true },
  category: { type: String, default: "General" },
  priority: { type: String, enum: ["High", "Medium", "Low"], default: "Low" },
  author: { type: String, required: true },
  content: { type: String, required: true },
  mail: { type: String },
  targetType: {
    type: String,
    enum: ["all", "department", "employee"],
    required: true,
  },
  targetValue: {
    type: Schema.Types.Mixed,
    default: null,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Announcement = mongoose.model("Announcement", AnnouncementSchema);
export default Announcement;
