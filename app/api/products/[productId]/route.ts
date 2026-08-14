import { products } from "@/lib/products";
import { Product } from "@/types/product";
import { validateProductBody } from "@/utils/product-utils";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest, { params }: { params: Promise<{ productId: string; }> }) {
    try {
        const { productId } = await params;
    
        const product = products.find(p => p.id === productId);
    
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
    
        const index = products.findIndex((p) => p.id === productId);
    
        if (index === -1) {
            return NextResponse.json(
                { message: "Product Not Found" },
                { status: 404 }
            );
        }
    
        products.splice(index, 1);
    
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

export async function PUT(req: NextRequest, { params }: { params: Promise<{ productId: string; }> }) {
    try {

        const { productId } = await params;
    
        const index = products.findIndex((p) => p.id === productId);
    
        if (index === -1) {
            return NextResponse.json(
                { message: "Product Not Found" },
                { status: 404 }
            );
        }
    
        const body: Product | null = validateProductBody(await req.json());
        
        if (!body) {
            return NextResponse.json(
                { message: "Invalid request" },
                { status: 400 }
            );
        }

        products[index] = body;
    
        return NextResponse.json(
            { updatedProduct: body }
        );
    } catch {
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }
}