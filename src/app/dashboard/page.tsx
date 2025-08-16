"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-client";
import { User } from "@supabase/supabase-js";

export default function DashboardPage() {
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");
	const router = useRouter();
	const supabase = createClient();

	useEffect(() => {
		const getUser = async () => {
			const {
				data: { user },
			} = await supabase.auth.getUser();
			if (user) {
				setUser(user);
			} else {
				router.push("/login");
			}
			setLoading(false);
		};
		getUser();
	}, [router, supabase.auth]);

	const handleLogout = async () => {
		await supabase.auth.signOut();
		router.push("/login");
	};

	const handleSubmitPost = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!user) return;

		setSubmitting(true);
		setError("");
		setSuccess("");

		try {
			const { data, error } = await supabase.from("posts").insert([
				{
					title,
					content,
					user_id: user.id,
				},
			]);

			if (error) {
				setError(error.message);
			} else {
				setSuccess("Post created successfully!");
				setTitle("");
				setContent("");
			}
		} catch (err) {
			setError("An unexpected error occurred");
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-xl">Loading...</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50 py-6">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="bg-white shadow rounded-lg">
					<div className="px-4 py-5 sm:p-6">
						<div className="flex justify-between items-center mb-6">
							<h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
							<button
								onClick={handleLogout}
								className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
							>
								Logout
							</button>
						</div>

						<div className="mb-6">
							<p className="text-gray-600">Welcome, {user?.email}!</p>
						</div>

						<div className="border-t pt-6">
							<h2 className="text-lg font-semibold text-gray-900 mb-4">
								Create a New Post
							</h2>

							<form onSubmit={handleSubmitPost} className="space-y-4">
								<div>
									<label
										htmlFor="title"
										className="block text-sm font-medium text-gray-700"
									>
										Title
									</label>
									<input
										type="text"
										id="title"
										required
										className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
										value={title}
										onChange={(e) => setTitle(e.target.value)}
										placeholder="Enter post title"
									/>
								</div>

								<div>
									<label
										htmlFor="content"
										className="block text-sm font-medium text-gray-700"
									>
										Content
									</label>
									<textarea
										id="content"
										rows={4}
										required
										className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
										value={content}
										onChange={(e) => setContent(e.target.value)}
										placeholder="Enter post content"
									/>
								</div>

								{error && (
									<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
										{error}
									</div>
								)}

								{success && (
									<div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
										{success}
									</div>
								)}

								<div>
									<button
										type="submit"
										disabled={submitting}
										className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
									>
										{submitting ? "Creating Post..." : "Create Post"}
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
