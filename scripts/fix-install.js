import { execSync } from 'child_process';
import { unlinkSync, existsSync } from 'fs';
import { join } from 'path';

const root = join(import.meta.dirname, '..');
const lockFile = join(root, 'package-lock.json');

// Remove existing broken lock file if present
if (existsSync(lockFile)) {
  unlinkSync(lockFile);
  console.log('Deleted existing package-lock.json');
}

// Run npm install to generate a fresh lock file and install deps
console.log('Running npm install...');
execSync('npm install', { cwd: root, stdio: 'inherit' });
console.log('Done! Fresh package-lock.json generated.');
