import { NextResponse } from "next/server";
import { createSubcategory, getSubcategories } from "@/actions/subcategories";
import { requireAdminAccess } from "@/lib/admin-auth";
import { subcategorySchema } from "@/lib/validators";

export async function GET() {
  try {
    const subcategories = await getSubcategories();
    return NextResponse.json(subcategories);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to load subcategories." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminAccess(request);
    const body = await request.json();
    const payload = subcategorySchema.parse(body);
    const subcategory = await createSubcategory(payload);
    return NextResponse.json(subcategory, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create subcategory.";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ message }, { status });
  }
}