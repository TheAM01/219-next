import Link from "next/link";

export default function NotFoundPage() {
    return (
        <main className="flex items-center justify-center w-full h-screen">
            <section className="text-2xl font-semibold">
                <div>We could not find this page on this site. </div>
                <div>Return to home?</div>
                <Link href={"/"} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer duration-150 text-sm font-normal">Yes</Link>
            </section>
        </main>
    )
}