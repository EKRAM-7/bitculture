"use client"

import Loader from "@/Components/Loader";
import { useEffect, useState } from "react";

export default function Home() {
	let [loading, seLoading] = useState(true)

	useEffect(() => {
		// seLoading(false)
		setTimeout(() => {
			seLoading(false)
		}, 2000);
	}, [])

	if (loading) {
		return (
			<Loader />
		)
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-24 z-10">
			<h1 className="text-4xl font-bold fade-in">BitCulture</h1>
			<h2 className="text-xl fade-in-move-up">Join the Culture</h2>
		</main>
	);
}