import { createContext, useContext, useEffect, useState } from "react";
import { getMeAPI } from "../services/auth.api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [token, setToken] = useState(localStorage.getItem("token"));

	useEffect(() => {
		const fetchUser = async () => {
			// 🔑 If user already exists (just logged in), don’t refetch
			if (!token || user) {
				setLoading(false);
				return;
			}

			const result = await getMeAPI(token);
			console.log("ME API RESULT:", result);

			if (result.status === "success") {
				setUser(result.data.user);
			} else {
				logout();
			}

			setLoading(false);
		};

		fetchUser();
	}, [token, user]);

	const login = (userData, token) => {
		localStorage.setItem("token", token);
		setToken(token);
		setUser(userData);
	};

	const logout = () => {
		localStorage.removeItem("token");
		setToken(null);
		setUser(null);
	};

	return (
		<AuthContext.Provider value={{ user, login, logout, loading }}>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => useContext(AuthContext);
