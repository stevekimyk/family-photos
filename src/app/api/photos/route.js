import fs from 'fs';
import path from 'path';

const PHOTO_DIR = 'D:\\Users\\user\\Pictures\\__Apple iphone\\202512_a';
const ALLOWED_EXT = new Set(['.jpg', '.jpeg', '.png', '.heic', '.webp']);

export async function GET() {
  const files = fs.readdirSync(PHOTO_DIR).filter((f) =>
    ALLOWED_EXT.has(path.extname(f).toLowerCase())
  );
  return Response.json(files);
}
