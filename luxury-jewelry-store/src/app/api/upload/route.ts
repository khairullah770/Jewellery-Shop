import { NextResponse } from "next/server";
import { uploadImage } from "@/lib/cloudinary";
import { requireAdminAccess } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    await requireAdminAccess(request);
    const formData = await request.formData();
    const files = formData.getAll("files").filter((file): file is File => file instanceof File);
    const folder = formData.get("folder");

    if (!files.length) {
      return NextResponse.json({ message: "No files were uploaded." }, { status: 400 });
    }

    const uploads = await Promise.all(
      files.map((file) => uploadImage(file, typeof folder === "string" && folder ? folder : "afghan-store")),
    );

    return NextResponse.json({
      urls: uploads.map((upload) => upload.secure_url),
      publicIds: uploads.map((upload) => upload.public_id),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ message }, { status });
  }
}
