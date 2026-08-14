import { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		absolute: "About"
	}
}

export default function AboutPage() {
	
	return (
		<main className="text-white">
			<section className="bg-gray-900 p-6 m-6 border border-gray-800">
				<h1 className="text-2xl font-bold">About page</h1>
			</section>
		</main>
	);
}