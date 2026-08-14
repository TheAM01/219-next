import Block from "@/components/Block"
import { Stars } from "@/components/Stars"
import { Metadata } from "next"


export const metadata: Metadata = {
	title: "Home",
}

export default function HomePage() {
	return (
		<main className="text-white flex flex-col gap-4">
			<section className="bg-gray-900 p-6 m-6 border border-gray-800">
				Hello, World!

				
			</section>

			<Block heading="Test">
				<Stars value={5} />
			</Block>
			<Block>
				<Stars value={5} />
			</Block>
		</main>
	)
}