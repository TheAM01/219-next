import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/products";
import { Product } from "@/types/product";
import { validateProductBody } from "@/utils/product-utils";


export async function GET() {
    return NextResponse.json(products);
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

        products.push(body);

        return NextResponse.json(
            { created: body },
            { status: 201 }
        );
    } catch {
        return NextResponse.json(
            { message: "We ran into an internal error" },
            { status: 500 }
        );
    }
}