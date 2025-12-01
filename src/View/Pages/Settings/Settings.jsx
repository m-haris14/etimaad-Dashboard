import { useState, useContext, useEffect } from "react";
import { CgProfile } from "react-icons/cg";
import { CiLock } from "react-icons/ci";
import axios from "axios";
import { AuthContext } from "../../Layout/AuthContext";

const Settings = () => {
  const { user, updateUser, token, logout } = useContext(AuthContext);

  const [formData, setFormData] = useState({ name: "", email: "" });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Prefill employee data
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.employeeName || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePasswordChange = (e) =>
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });

  // ------------------ Update Profile ------------------
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.put(
        `http://localhost:5000/employee/${user._id}`,
        {
          employeeName: formData.name,
          email: formData.email,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      updateUser(res.data.employee);
      setMessage("Profile updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  // ------------------ Update Password ------------------
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword.trim() || !newPassword.trim()) {
      return setError("All fields are required");
    }

    if (newPassword !== confirmPassword) {
      return setError("New passwords do not match");
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/employee/${user._id}/password`,
        {
          currentPassword,
          newPassword,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setMessage(res.data.message);

      // Optional: force logout after password change
      // logout();
    } catch (err) {
      setError(err.response?.data?.message || "Password update failed");
    }
  };

  return (
    <div>
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-gray-500 mt-1">
          Manage account settings for {user?.employeeName}.
        </p>
      </div>

      {/* Profile Section */}
      <div className="flex flex-col gap-4 w-full border border-stone-300 rounded-lg mt-6 p-6">
        <div className="flex gap-2 items-center">
          <span className="p-2 rounded bg-blue-100 flex justify-center items-center">
            <CgProfile size={18} color="blue" />
          </span>
          <div>
            <p className="font-semibold">Profile Information</p>
            <p className="text-xs text-gray-600">
              Update your personal details.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSaveProfile}
          className="grid grid-cols-2 gap-4 mt-5 text-sm"
        >
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              className="border rounded p-2"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="border rounded p-2"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-span-2">
            <button className="bg-blue-600 text-white p-2 rounded-md w-full hover:bg-blue-700">
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Password Section */}
      <div className="flex flex-col gap-4 w-full border border-stone-300 rounded-lg mt-6 p-6">
        <div className="flex gap-2 items-center">
          <span className="p-2 rounded bg-blue-100 flex justify-center items-center">
            <CiLock size={18} color="blue" />
          </span>
          <div>
            <p className="font-semibold">Security Settings</p>
            <p className="text-xs text-gray-600">Manage your password.</p>
          </div>
        </div>

        <form
          onSubmit={handleUpdatePassword}
          className="grid grid-cols-2 gap-4 mt-5 text-sm"
        >
          <div className="col-span-2 flex flex-col gap-2">
            <label className="font-semibold">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              className="border rounded p-2"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold">New Password</label>
            <input
              type="password"
              name="newPassword"
              className="border rounded p-2"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="border rounded p-2"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              required
            />
          </div>

          <div className="col-span-2">
            <button className="bg-blue-600 text-white p-2 rounded-md w-full hover:bg-blue-700">
              Update Password
            </button>
          </div>
        </form>
      </div>

      {/* Messages */}
      {message && (
        <p className="text-green-600 text-center font-medium mt-4">{message}</p>
      )}
      {error && (
        <p className="text-red-600 text-center font-medium mt-4">{error}</p>
      )}
    </div>
  );
};

export default Settings;
