import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";
import { userService } from "../services/userService";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("lms_user");
    return u ? JSON.parse(u) : null;
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    if (user?.role === "admin") fetchUsers();
  }, [user?.role]);

  const login = async ({ email, password, role }) => {
    setLoading(true);
    try {
      const { user, token } = await authService.login({ email, password });
      localStorage.setItem("lms_token", token);
      localStorage.setItem("lms_user", JSON.stringify(user));
      setUser(user);
      return { ok: true };
    } catch (e) {
      return { ok: false, message: e.response?.data?.message || "Login failed" };
    } finally { setLoading(false); }
  };

  // ✅ NEW: Register function
  const register = async ({ name, email, password, role }) => {
    setLoading(true);
    try {
      const { user, token } = await authService.register({ name, email, password, role });
      localStorage.setItem("lms_token", token);
      localStorage.setItem("lms_user", JSON.stringify(user));
      setUser(user);
      return { ok: true, user };
    } catch (e) {
      const msg = e.response?.data?.message
        || Object.values(e.response?.data?.errors || {})[0]?.[0]
        || "Registration failed";
      return { ok: false, message: msg };
    } finally { setLoading(false); }
  };

  const logout = async () => {
    try { await authService.logout(); } catch {}
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_user");
    setUser(null);
  };

  const addUser = async (data) => {
    const u = await userService.create(data);
    setUsers((p) => [u, ...p]);
  };
  const updateUser = async (id, data) => {
    const u = await userService.update(id, data);
    setUsers((p) => p.map((x) => (x.id === id ? u : x)));
  };
  const deleteUser = async (id) => {
    await userService.remove(id);
    setUsers((p) => p.filter((x) => x.id !== id));
  };

  return (
    <AuthContext.Provider value={{
      user, users, loading,
      login, register, logout,
      addUser, updateUser, deleteUser, fetchUsers
    }}>
      {children}
    </AuthContext.Provider>
  );
}