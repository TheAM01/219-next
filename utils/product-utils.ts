import { Product, Review } from "@/types/product";

export function averageStars(reviews: Product["reviews"]): number {
    if (reviews.length === 0) return 0;
    return (
        reviews.reduce((sum: number, r: Review) => sum + r.stars, 0) /
        reviews.length
    );
}

export function validateProductBody(body: Partial<Product>): Product | null {
    if (!body) {
        return null;
    }

    if (!body.id || !body.title || !body.brand || !body.price || !body.boxContent || !body.image || !body.reviews) {
        return null;
    }

    return body as Product;
}