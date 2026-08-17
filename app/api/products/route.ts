import { NextRequest, NextResponse } from "next/server";
// import { products } from "@/lib/products";
import { Product } from "@/types/product";
import { validateProductBody } from "@/utils/product-utils";
import { connectDb } from "@/lib/mongodb";


export async function GET() {
    try {
        const db = await connectDb();
        const productsCollection = db.collection("products");
        const allProducts = await productsCollection.find({}).toArray();
        return NextResponse.json(allProducts);
    } catch(err) {
        console.error(err);
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        const body: Product | null = validateProductBody(await req.json());

        if (!body) {
            return NextResponse.json(
                { message: "Invalid request" },
                { status: 400 }
            );
        }
        const db = await connectDb();
        const productsCollection = db.collection("products");

        const createdProduct = await productsCollection.insertOne(body);

        return NextResponse.json(
            { created: createdProduct },
            { status: 201 }
        );
    } catch {
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }
}