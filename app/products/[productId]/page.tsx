import ProductDetail from "@/components/ProductDetails";
import { products } from "@/lib/products";
import { Product } from "@/types/product";
import { Metadata } from "next";

type ProductPageProps = { 
    params: Promise<{ 
        productId: string;
    }> 
}


export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {

    const { productId } = await params;

    const res = await fetch(`http://localhost:3000/api/products/${productId}`)
    const product: Product = await res.json();

    return {
        title: `${product?.title ?? "Not Found"}`,
    }
}



export default async function ProductDetailsPage({ params }: ProductPageProps) {

    const { productId } = await params;

    const res = await fetch(`http://localhost:3000/api/products/${productId}`)
    const product: Product = await res.json();

    if (!product) {
        return (
            <p className="text-red-500">No product found with matching ID!</p>
        )
    }

    return (
        <main>
            <section className="mx-auto max-w-5xl">

                <h1>See details for {productId}</h1>
                
                <ProductDetail product={product} />

            </section>
        </main>
    )
}
