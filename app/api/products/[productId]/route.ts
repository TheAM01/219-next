import { connectDb } from "@/lib/mongodb";
import { products } from "@/lib/products";
import { Product } from "@/types/product";
import { validateProductBody } from "@/utils/product-utils";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest, { params }: { params: Promise<{ productId: string; }> }) {
    try {
        const { productId } = await params;
    
        const db = await connectDb();
        const productsCollection = db.collection("products");
        const product = await productsCollection.findOne({ id: productId })
    
        if (!product) {
            return NextResponse.json(
                { message: "Product Not Found" },
                { status: 404 }
            );
        }
        
        return NextResponse.json(product);
    } catch {
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }

}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ productId: string; }> }) {
    try {
        const { productId } = await params;
    
        const db = await connectDb();
        const productsCollection = db.collection("products");
        const deletedProduct = await productsCollection.deleteOne({ id: productId })
    
        if (!deletedProduct) {
            return NextResponse.json(
                { message: "Product Not Found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Product deleted!" }
        );
    } catch {
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }

}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ productId: string; }> }) {
    try {

        const { productId } = await params;
    
        const body: Partial<Product> | null = await req.json();
        
        if (!body) {
            return NextResponse.json(
                { message: "Invalid request" },
                { status: 400 }
            );
        }

        const db = await connectDb();
        const productsCollection = db.collection("products");
        const updatedProduct = await productsCollection.updateOne(
            { id: productId },
            { $set: body }
        );

        if (!updatedProduct) {
            return NextResponse.json(
                { message: "Product Not Found" },
                { status: 404 }
            );
        }
    
        return NextResponse.json(
            { updatedProduct }
        );
    } catch {
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }
}