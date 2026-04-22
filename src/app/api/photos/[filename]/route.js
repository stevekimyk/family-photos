import fs from 'fs';
import path from 'path';

const PHOTO_DIR = 'D:\\Users\\user\\Pictures\\__Apple iphone\\202512_a';
const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.heic': 'image/heic',
  '.webp': 'image/webp',
};

export async function GET(_req, ctx) {
  const { filename } = await ctx.params;

  // 경로 탈출 방지
  const safe = path.basename(filename);
  const filepath = path.join(PHOTO_DIR, safe);

  if (!fs.existsSync(filepath)) {
    return new Response('Not found', { status: 404 });
  }

  const ext = path.extname(safe).toLowerCase();
  const contentType = MIME[ext] ?? 'application/octet-stream';
  const buffer = fs.readFileSync(filepath);

  return new Response(buffer, {
    headers: { 'Content-Type': contentType },
  });
}
