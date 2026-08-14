import { Stars } from "@/components/Stars";
import { products } from "@/lib/products";
import Link from "next/link";

export default async function AllProductReviewsPage({ params }: { params: Promise<{ productId: string; }> }) {

    const { productId } = await params;

    const product = products.find(p => p.id === productId);

    if (!product) {
        return (
            <main>
                No product found with ID: {productId}
            </main>
        );
    }

    return (
        <main>
            {/* Reviews */}
            <section className="mt-12 border-t border-zinc-200 pt-8">
                <h2 className="text-xl font-bold text-zinc-900">
                    Reviews ({product.reviews.length})
                </h2>

                {product.reviews.length === 0 ? (
                    <p className="mt-4 text-zinc-500">
                        No reviews yet. Be the first to share your thoughts.
                    </p>
                ) : (
                    <div className="flex flex-col mt-6 gap-5">
                        {product.reviews.map((review, i) => (
                            <Link
                                href={`/products/${product.id}/reviews/${i}`}
                                key={i}
                                className="rounded-xl border border-zinc-200 bg-white p-5"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold text-zinc-900">
                                        {review.author}
                                    </span>
                                    <Stars value={review.stars} />
                                </div>
                                <p className="mt-2 text-zinc-600">
                                    {review.comment}
                                </p>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}