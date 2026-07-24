import { NextResponse } from "next/server";
import { createProduct, getProducts } from "@/actions/products";
import { requireAdminAccess } from "@/lib/admin-auth";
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
    await requireAdminAccess(request);
    const body = await request.json();
    const payload = productSchema.parse(body);
    const product = await createProduct(payload);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create product.";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ message }, { status });
  }
}
