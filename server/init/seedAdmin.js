import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "../Model/user.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    const existingAdmin = await Admin.findOne({
      email: "uzairrana1@gmail.com",
    });
    if (existingAdmin) {
      console.log("✅ Admin already exists.");
      process.exit(0);
    }

    const admin = new Admin({
      name: "Uzair Rana",
      email: "uzairrana1@gmail.com",
      password: "uzairrana1", // plaintext will be hashed automatically
    });

    await admin.save();
    console.log("🎉 Default admin created successfully!");
    process.exit(0);
  })
  .catch((err) => console.log("❌ DB Connection Error:", err));
