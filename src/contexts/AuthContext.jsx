import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("@token") || null);

    const login = (novoToken) => {
        setToken(novoToken);
        localStorage.setItem("@token", novoToken);
    };

    const logout = () => {
        setToken(null);
        localStorage.removeItem("@token");
        window.location.href = "/";
    };

    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);