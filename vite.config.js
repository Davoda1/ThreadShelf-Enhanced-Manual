import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'vite';

const media = new URL('./public/media/', import.meta.url);
const screenshotSizes = Object.fromEntries(readdirSync(media).filter(name => name.endsWith('.png')).map(name => {
  const png = readFileSync(new URL(name, media));
  if (png.toString('hex', 0, 8) !== '89504e470d0a1a0a' || png.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error(`Invalid screenshot: ${name}`);
  }
  return [`/media/${name}`, { width: png.readUInt32BE(16), height: png.readUInt32BE(20) }];
}));

export default defineConfig({
  base: './',
  define: { __SCREENSHOT_SIZES__: JSON.stringify(screenshotSizes) },
  build: { sourcemap: false, target: 'es2022' }
});
