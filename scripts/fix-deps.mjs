import { execSync } from 'child_process';

try {
  console.log('Running npm install to generate fresh package-lock.json...');
  execSync('cd /vercel/share/v0-project && npm install --legacy-peer-deps', { stdio: 'inherit' });
  console.log('Done! package-lock.json has been regenerated.');
} catch (error) {
  console.error('Error:', error.message);
}
