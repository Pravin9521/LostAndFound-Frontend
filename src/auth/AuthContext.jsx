import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

function parseJwt(token) {
    try {
        if (!token) return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.exp * 1000 < Date.now()) return null;
        return payload;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const t = localStorage.getItem("token");
        if (t && t !== "null" && t !== "undefined") {
            setToken(t);
        }
        setLoading(false);
    }, []);

    const user = token ? parseJwt(token) : null;
    const role = user?.role?.replace("ROLE_", "") || null;

    const login = (jwt) => {
        localStorage.setItem("token", jwt);
        setToken(jwt);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    // logout ONLY after loading finished
    useEffect(() => {
        if (!loading && token && !user) {
            logout();
        }
    }, [loading, token]);

    return (
        <AuthContext.Provider
            value={{ token, role, login, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
