import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Home = () => {
	const { user, loading } = useAuth();

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center text-white">
				Loading...
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-linear-to-br from-[#05070d] via-[#090c18] to-black text-white">
			<Navbar />

			<div className="flex items-center justify-center h-[calc(100vh-72px)]">
				{user ? (
					<h1 className="text-4xl font-semibold">Welcome, {user.username}!</h1>
				) : (
					<h1 className="text-4xl font-semibold">Welcome! Please login</h1>
				)}
			</div>
		</div>
	);
};

export default Home;
