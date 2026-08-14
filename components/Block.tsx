export default function Block({ heading, children }: { heading?: string; children: React.ReactNode; }) {
    return (
        <section className="mx-6 border text-black border-gray-300 rounded-lg flex flex-col">
            {heading && 
                <div className="p-2 border-b border-gray-300">
                    <h2 className="font-bold text-2xl">{heading}</h2>
                </div>
            }
            <div className="p-2">
                {children}
            </div>
        </section>
    )
}