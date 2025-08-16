import Link from "next/link";

export default function Home() {
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center">
			<div className="max-w-md w-full text-center">
				<h1 className="text-3xl font-bold text-gray-900 mb-6">
					NextJS + Supabase Debug App
				</h1>
				<p className="text-gray-600 mb-8">
					A simple app to test authentication and database operations
				</p>
				<div className="space-y-4">
					<Link
						href="/login"
						className="block w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
					>
						Login
					</Link>
					<Link
						href="/signup"
						className="block w-full bg-gray-200 text-gray-900 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors"
					>
						Sign Up
					</Link>
				</div>
			</div>
		</div>
	);
}
