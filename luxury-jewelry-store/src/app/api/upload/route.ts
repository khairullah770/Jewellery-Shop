import { NextResponse } from "next/server";
import { uploadImage } from "@/lib/cloudinary";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files").filter((file): file is File => file instanceof File);

    if (!files.length) {
      return NextResponse.json({ message: "No files were uploaded." }, { status: 400 });
    }

    const uploads = await Promise.all(files.map((file) => uploadImage(file)));

    return NextResponse.json({
      urls: uploads.map((upload) => upload.secure_url),
      publicIds: uploads.map((upload) => upload.public_id),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ message }, { status: 500 });
  }
}
