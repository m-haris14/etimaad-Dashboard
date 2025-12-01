import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Layout/AuthContext";

const UserLogin = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/login", {
        employeeId,
        password,
      });

      // Store full employee data in state and minimal JWT
      login(res.data.employee, res.data.token);

      navigate("/"); // Redirect to dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen items-center justify-center bg-linear-to-br from-blue-50 to-blue-200">
      {/* Logo */}
      <div className="mb-6 flex flex-col items-center">
        <div className="text-2xl h-20 w-20 flex justify-center items-center font-semibold text-center rounded-2xl bg-blue-900 text-white">
          EE
        </div>
        <p className="text-sm text-blue-900 mt-1 text-center">
          Etimaad Engineering Company
        </p>
        <p className="text-sm text-stone-500 mt-1 text-center">
          HR & Payroll Management System
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-white border border-t-4 border-blue-950 shadow-xl rounded-2xl p-8 w-[400px]">
        <p className="text-center text-2xl font-bold text-blue-950">
          Employee Login
        </p>
        <p className="text-sm text-stone-600 mt-1 text-center">
          Enter your credentials to access the system
        </p>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">
              Employee ID
            </label>
            <input
              type="text"
              placeholder="Enter your Employee ID"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              required
              className="w-full p-2 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-400 outline-none"
              autoComplete="off"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-2 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-400 outline-none"
              autoComplete="current-password"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-700 hover:bg-blue-800 text-white py-2 rounded-lg mt-2 transition-all"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
