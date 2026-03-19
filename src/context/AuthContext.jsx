import { createContext, useState } from "react";
import {
  getUsers,
  saveUsers,
  getCurrentUser,
  setCurrentUser,
  removeCurrentUser
} from "../utils/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser());

  const signup = (email, password) => {
    const users = getUsers();

    const exists = users.find((u) => u.email === email);

    if (exists) {
      return { success: false, message: "User already exists" };
    }

    users.push({ email, password });
    saveUsers(users);

    return { success: true };
  };

  const login = (email, password) => {
    const users = getUsers();

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      return { success: false, message: "Invalid credentials" };
    }

    setUser(email);
    setCurrentUser(email);

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    removeCurrentUser();
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}