import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { registerUserAPI } from "../services/auth.api";

const Register = () => {
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");

	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");

		const result = await registerUserAPI({
			username,
			email,
			password,
		});

		if (result.status === "success") {
			// Redirect to login after successful registration
			navigate("/login");
		} else {
			setError(result.message);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#05070d] via-[#090c18] to-black text-white">
			<div className="w-full max-w-md px-6">
				<h1 className="text-5xl font-semibold text-center mb-8">Register</h1>

				<form onSubmit={handleSubmit}>
					{/* Username */}
					<div className="mb-4">
						<input
							type="text"
							placeholder="Username"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							className="w-full px-4 py-3 rounded-lg bg-[#111827]/80 border border-[#1f2937]
							text-white placeholder-gray-400 focus:outline-none focus:ring-2 
							focus:ring-violet-500 transition"
						/>
					</div>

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

						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
						>
							{showPassword ? <FaEye /> : <FaEyeSlash />}
						</button>
					</div>

					{/* Error */}
					{error && (
						<p className="text-red-400 text-sm mb-4 text-center">{error}</p>
					)}

					{/* Register button */}
					<button
						type="submit"
						disabled={!username || !email || !password}
						className="w-full py-3 rounded-lg bg-[#0f172a] border border-[#1f2937]
						text-gray-400 hover:text-white hover:border-violet-500
						disabled:opacity-50 disabled:cursor-not-allowed
						transition"
					>
						Create Account
					</button>
				</form>

				<p className="text-center text-sm text-violet-400 mt-6 hover:underline">
					<Link to="/login">Already have an account? Go to Login</Link>
				</p>
			</div>
		</div>
	);
};

export default Register;
