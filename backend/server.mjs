import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, URL } from 'url';
import { sendJson, readDatabase } from './controllers/dbController.mjs';
import { handleAuthRoutes } from './routes/authRoutes.mjs';
import { handleTeamRoutes } from './routes/teamRoutes.mjs';
import { handleServiceRoutes } from './routes/serviceRoutes.mjs';
import { handleProjectRoutes } from './routes/projectRoutes.mjs';
import { handleCmsRoutes } from './routes/cmsRoutes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 5000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function serveStaticFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  try {
    if (pathname === '/api/health' && req.method === 'GET') {
      const db = readDatabase();
      return sendJson(res, 200, {
        ok: true,
        service: 'NEXTERA Technologies Backend API',
        database: db.meta,
        counts: {
          teamMembers: (db.teamMembers || []).length,
          serviceCategories: (db.serviceCategories || []).length,
          projects: (db.projects || []).length,
          teamTasks: (db.teamTasks || []).length,
        },
      });
    }

    const handled =
      (await handleAuthRoutes(req, res, pathname)) !== false ||
      (await handleTeamRoutes(req, res, pathname)) !== false ||
      (await handleServiceRoutes(req, res, pathname)) !== false ||
      (await handleProjectRoutes(req, res, pathname)) !== false ||
      (await handleCmsRoutes(req, res, pathname)) !== false;

    if (handled) return;

    // Serve built Vite frontend from dist/ in production (e.g. Render)
    if (req.method === 'GET' && !pathname.startsWith('/api') && fs.existsSync(DIST_DIR)) {
      const safeRelPath = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, '');
      let candidate = path.join(DIST_DIR, safeRelPath);

      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return serveStaticFile(res, candidate);
      }

      const indexHtml = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        return serveStaticFile(res, indexHtml);
      }
    }

    sendJson(res, 404, { ok: false, error: `Route not found: ${req.method} ${pathname}` });
  } catch (err) {
    sendJson(res, 500, { ok: false, error: err?.message || 'Internal Server Error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[Backend] NEXTERA Technologies server running at http://localhost:${PORT}`);
});
