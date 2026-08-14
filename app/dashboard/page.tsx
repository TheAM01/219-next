import { Product } from "@/types/product";
import ProductDashboardClient from "./ProductDashboardClient";

export default async function ProductDashboardPage() {
    const res = await fetch('http://localhost:3000/api/products');
    const products: Product[] = await res.json();

    return <ProductDashboardClient products={products} />
}