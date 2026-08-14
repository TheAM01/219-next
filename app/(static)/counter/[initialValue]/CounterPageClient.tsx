"use client";

import { useState } from "react";

export default function CounterPageClient({ initialValue }: { initialValue: number }) {
    const [counter, setCounter] = useState<number>(initialValue);
    
    return (
        <main>
            <div>
                {counter}
            </div>

            <button onClick={() => setCounter(counter+1)}>
                +1
            </button>
        </main>
    )
}