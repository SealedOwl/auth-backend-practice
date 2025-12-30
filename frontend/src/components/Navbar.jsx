import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const [open, setOpen] = useState(false);

	const handleLogout = () => {
		logout();
		setOpen(false);
		navigate("/login");
	};

	return (
		<nav className="w-full px-6 py-4 flex items-center justify-between bg-[#05070d]/80 backdrop-blur border-b border-[#111827] text-white">
			{/* Left */}
			<h1 className="text-lg font-semibold tracking-wide">Auth Practice</h1>

			{/* Right */}
			{!user ? (
				<Link
					to="/login"
					className="px-5 py-2 rounded-lg bg-[#0f172a] border border-[#1f2937]
					text-gray-300 hover:text-white hover:border-violet-500
					transition cursor-pointer"
				>
					Login
				</Link>
			) : (
				<div className="relative">
					{/* Username button */}
					<button
						onClick={() => setOpen(!open)}
						className="px-5 py-2 rounded-lg bg-[#0f172a] border border-[#1f2937]
						text-gray-300 hover:text-white hover:border-violet-500
						transition cursor-pointer"
					>
						{user.username}
					</button>

					{/* Dropdown */}
					{open && (
						<div className="absolute right-0 mt-2 w-32 rounded-lg bg-[#0b1220] border border-[#1f2937] shadow-lg">
							<button
								onClick={handleLogout}
								className="w-full px-4 py-2 text-left text-sm text-gray-300
								hover:bg-[#111827] hover:text-white rounded-lg cursor-pointer"
							>
								Logout
							</button>
						</div>
					)}
				</div>
			)}
		</nav>
	);
};

export default Navbar;
