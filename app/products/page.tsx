import { Product } from "@/types/product";
// import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Metadata } from "next";


export const metadata: Metadata = {
	title: "All Products",
}


export default async function AllProductsPage() {

    const res = await fetch("http://localhost:3000/api/products");
    const products: Product[] = await res.json();

    return (
        <main>
            <section className="mx-auto max-w-5xl">

                <h1>Browse our products collection</h1>
                
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

            </section>
        </main>
    )
}