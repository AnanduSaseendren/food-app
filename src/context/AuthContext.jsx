import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const AUTH_KEY = "fooddelivery_user";

const MOCK_USER = {
  email: "demotest@gmail.com",
  password: "123456",
  name: "Anandu",
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = (email, password) => {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      const payload = { name: MOCK_USER.name, email: MOCK_USER.email };
      setUser(payload);
      localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const register = ({ name, email, password }) => {
    const payload = { name, email };
    setUser(payload);
    localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
