import { createContext, useContext, useState } from "react";
import axios from "axios";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const login = async (username, password) => {
    const res = await axios.post("http://localhost:8092/api/auth/login", { username, password });
    const jwtToken = res.data.token;
    setToken(jwtToken);
    localStorage.setItem("token", jwtToken);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  const authAxios = axios.create({
    baseURL: "http://localhost:8092/",
    headers: { Authorization: token ? `Bearer ${token}` : "" },
  });

  return (
    <AuthContext.Provider value={{ token, login, logout, authAxios }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to consume the AuthContext easily
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
