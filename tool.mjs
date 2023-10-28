import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

export function validate(frames) {
  if (!Array.isArray(frames)) throw new TypeError('Expected a frame list');
  const seen = new Set();
  return frames.map(frame => {
    if (!/^[A-Z0-9-]+$/.test(frame.sleeve || '') || !Number.isInteger(frame.frame) || frame.frame < 1) throw new Error('Invalid sleeve or frame number');
    const key = frame.sleeve + ':' + frame.frame;
    if (seen.has(key)) throw new Error('Repeated frame reference: ' + key);
    seen.add(key);
    return { sleeve: frame.sleeve, frame: frame.frame, stock: String(frame.stock || ''), note: String(frame.note || '') };
  });
}

export function order(frames) {
  return validate(frames).sort((a, b) => a.sleeve.localeCompare(b.sleeve, 'en', { numeric: true }) || a.frame - b.frame);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(order(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
