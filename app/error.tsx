"use client";


type ErrorPageProps = {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}


export default function ErrorPage({ error, reset }: ErrorPageProps) {
    return (
        <main className="flex items-center justify-center w-full h-screen">
            <section className="text-">
                We ran into an error
                <div className="bg-black text-red-500 p-4 rounded-md">
                    {error.message}
                </div>

                <button
                    className="bg-black text-white px-2 py-1 rounded-lg mt-2"
                    onClick={reset}
                >
                    Try again
                </button>
            </section>
        </main>
    )
}