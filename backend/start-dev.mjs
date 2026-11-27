import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const backendProc = spawn(process.execPath, [path.join(rootDir, 'backend', 'server.mjs')], {
  cwd: rootDir,
  stdio: 'inherit',
});

const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
const frontendProc = spawn(
  process.execPath,
  [viteBin, '--config', path.join(rootDir, 'frontend', 'vite.config.ts')],
  {
    cwd: rootDir,
    stdio: 'inherit',
  }
);

function shutdown() {
  backendProc.kill();
  frontendProc.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

frontendProc.on('exit', (code) => {
  backendProc.kill();
  process.exit(code ?? 0);
});
