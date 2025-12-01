import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [designation, setDesignation] = useState(() =>
    localStorage.getItem("designation")
  );

  // LOGIN
  const login = (employeeData, tokenValue) => {
    if (!employeeData || !tokenValue) return;

    setUser(employeeData);
    setToken(tokenValue);
    setDesignation(employeeData.designation);

    localStorage.setItem("user", JSON.stringify(employeeData));
    localStorage.setItem("token", tokenValue);
    localStorage.setItem("designation", employeeData.designation);
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    setToken(null);
    setDesignation(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("designation");
  };

  // UPDATE USER (Profile Update)
  const updateUser = (updatedUser) => {
    if (!updatedUser) return;

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  // Sync state if localStorage changes externally (optional, for multi-tab)
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      const storedToken = localStorage.getItem("token");
      const storedDesignation = localStorage.getItem("designation");

      setUser(storedUser);
      setToken(storedToken);
      setDesignation(storedDesignation);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, designation, login, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
