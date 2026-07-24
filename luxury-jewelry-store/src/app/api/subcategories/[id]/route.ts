import { NextResponse } from "next/server";
import { deleteSubcategory, getSubcategoryById, updateSubcategory } from "@/actions/subcategories";
import { requireAdminAccess } from "@/lib/admin-auth";
import { subcategorySchema } from "@/lib/validators";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const subcategory = await getSubcategoryById(id);

    if (!subcategory) {
      return NextResponse.json({ message: "Subcategory not found." }, { status: 404 });
    }

    return NextResponse.json(subcategory);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Failed to load subcategory." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdminAccess(request);
    const { id } = await params;
    const body = await request.json();
    const payload = subcategorySchema.parse(body);
    const subcategory = await updateSubcategory(id, payload);
    return NextResponse.json(subcategory);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update subcategory.";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ message }, { status });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdminAccess(request);
    const { id } = await params;
    await deleteSubcategory(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete subcategory.";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}