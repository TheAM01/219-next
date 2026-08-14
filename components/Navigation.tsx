import Link from "next/link";

export default function Navigation() {
    return (
        <nav className="items-center w-full border-b border-foreground flex justify-around">
            <div className="font-bold text-2xl text-gray-700">219Next</div>
            <div className="flex gap-4 text-sm text-gray-800">
                <Link className="hover:text-gray-500 hover:underline duration-150" href="/">Home</Link>
                <Link className="hover:text-gray-500 hover:underline duration-150" href="/about">About</Link>
                <Link className="hover:text-gray-500 hover:underline duration-150" href="/contact">Contact Us</Link>
                <Link className="hover:text-gray-500 hover:underline duration-150" href="/products">Products</Link>
                <Link className="hover:text-gray-500 hover:underline duration-150" href="/counter/1">Counter</Link>
            </div>
        </nav>
    )
}