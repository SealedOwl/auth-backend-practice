import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { loginUserAPI } from "../services/auth.api";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);

	const navigate = useNavigate();
	const { login } = useAuth();

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			const result = await loginUserAPI({ email, password });
			console.log(result);

			if (result.status === "success") {
				//  Tell AuthContext that login happened
				login(result.data.user, result.data.token);

				// Navigate to home
				navigate("/");
			} else {
				console.error(result.message);
			}
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#05070d] via-[#090c18] to-black text-white">
			<div className="w-full max-w-md px-6">
				{/* Heading */}
				<h1 className="text-5xl font-semibold text-center mb-8">Login</h1>

				<form onSubmit={handleSubmit}>
					{/* Email */}
					<div className="mb-4">
						<input
							type="email"
							placeholder="Email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className="w-full px-4 py-3 rounded-lg bg-[#111827]/80 border border-[#1f2937] 
						text-white placeholder-gray-400 focus:outline-none focus:ring-2 
						focus:ring-violet-500 transition"
						/>
					</div>

					{/* Password */}
					<div className="relative mb-6">
						<input
							type={showPassword ? "text" : "password"}
							placeholder="Password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className="w-full px-4 py-3 rounded-lg bg-[#111827]/80 border border-[#1f2937]
						text-white placeholder-gray-400 focus:outline-none focus:ring-2 
						focus:ring-violet-500 transition"
						/>

						{/* Toggle password */}
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
						>
							{showPassword ? <FaEye /> : <FaEyeSlash />}
						</button>
					</div>

					{/* Login button */}
					<button
						type="submit"
						disabled={!email || !password}
						className="w-full py-3 rounded-lg bg-[#0f172a] border border-[#1f2937]
					text-gray-400 hover:text-white hover:border-violet-500
					disabled:opacity-50 disabled:cursor-not-allowed
					transition cursor-pointer"
					>
						Login
					</button>
				</form>

				{/* Signup link */}
				<p className="text-center text-sm text-violet-400 mt-6 hover:underline cursor-pointer">
					<Link to={"/register"}>Go to Signup</Link>
				</p>
			</div>
		</div>
	);
};

export default Login;
