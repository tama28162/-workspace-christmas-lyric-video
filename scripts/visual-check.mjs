import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const FRAMES = [0, 200, 400, 620, 770];
const SCALE = '0.5';
const MAX_DIFF_PERCENT = 0.5;

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'visual-check-'));
let failed = false;

for (const frame of FRAMES) {
  const actualPath = path.join(tmpDir, `frame_${frame}.png`);
  const goldenPath = path.resolve('docs/golden', `frame_${frame}.png`);

  execSync(
    `npx remotion still src/index.ts ChristmasPleaseDontCallSegment ${actualPath} --frame=${frame} --scale=${SCALE}`,
    { stdio: 'inherit' },
  );

  if (!fs.existsSync(goldenPath)) {
    console.error(`Missing golden image: ${goldenPath}`);
    failed = true;
    continue;
  }

  const actual = PNG.sync.read(fs.readFileSync(actualPath));
  const golden = PNG.sync.read(fs.readFileSync(goldenPath));
  if (actual.width !== golden.width || actual.height !== golden.height) {
    console.error(
      `Frame ${frame}: size mismatch (${actual.width}x${actual.height} vs ${golden.width}x${golden.height})`,
    );
    failed = true;
    continue;
  }

  const diff = new PNG({ width: actual.width, height: actual.height });
  const changed = pixelmatch(golden.data, actual.data, diff.data, actual.width, actual.height, {
    threshold: 0.1,
  });
  const diffPercent = (100 * changed) / (actual.width * actual.height);
  console.log(`Frame ${frame}: ${diffPercent.toFixed(3)}% pixels differ`);
  if (diffPercent > MAX_DIFF_PERCENT) {
    failed = true;
  }
}

fs.rmSync(tmpDir, { recursive: true, force: true });
process.exit(failed ? 1 : 0);
