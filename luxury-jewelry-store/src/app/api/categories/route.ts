import { NextResponse } from "next/server";
import { createCategory, getCategories } from "@/actions/categories";
import { categorySchema } from "@/lib/validators";

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to load categories." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = categorySchema.parse(body);
    const category = await createCategory(payload);
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create category.";
    return NextResponse.json({ message }, { status: 400 });
  }
}
