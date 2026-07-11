import { NextResponse } from "next/server";
import { createProduct, getProducts } from "@/actions/products";
import { productSchema } from "@/lib/validators";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to load products." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = productSchema.parse(body);
    const product = await createProduct(payload);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create product.";
    return NextResponse.json({ message }, { status: 400 });
  }
}
