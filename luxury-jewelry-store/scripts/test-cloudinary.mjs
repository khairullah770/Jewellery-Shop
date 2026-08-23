import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { v2 as cloudinary } from "cloudinary";

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) return;

  const fileContents = readFileSync(filePath, "utf8");

  for (const line of fileContents.split(/\r?\n/)) {
    const trimmedLine = line.trim();
    if (!trimmedLine || trimmedLine.startsWith("#") || !trimmedLine.includes("=")) continue;
    const separatorIndex = trimmedLine.indexOf("=");
    const key = trimmedLine.slice(0, separatorIndex).trim();
    const value = trimmedLine.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) process.env[key] = value;
  }
}

const projectRoot = resolve(process.cwd());
for (const envFile of [".env.local", ".env.development.local", ".env"]) {
  loadEnvFile(resolve(projectRoot, envFile));
}

if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error("Cloudinary credentials missing in environment.");
  process.exit(1);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

async function main() {
  const imagePath = resolve(projectRoot, "public", "herosection.png");

  try {
    const result = await cloudinary.uploader.upload(imagePath, { folder: "luxury-jewelry-test" });
    console.log("Upload successful:", result.secure_url);
    console.log("Public ID:", result.public_id);
  } catch (err) {
    console.error("Upload failed:", err);
    process.exit(1);
  }
}

main();
