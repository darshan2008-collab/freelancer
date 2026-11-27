import http from 'http';
import { URL } from 'url';
import { sendJson, readDatabase } from './controllers/dbController.mjs';
import { handleAuthRoutes } from './routes/authRoutes.mjs';
import { handleTeamRoutes } from './routes/teamRoutes.mjs';
import { handleServiceRoutes } from './routes/serviceRoutes.mjs';
import { handleProjectRoutes } from './routes/projectRoutes.mjs';
import { handleCmsRoutes } from './routes/cmsRoutes.mjs';

const PORT = Number(process.env.PORT || 5000);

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
        service: 'DevSphere Studio Backend API',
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

    if (!handled) {
      sendJson(res, 404, { ok: false, error: `Route not found: ${req.method} ${pathname}` });
    }
  } catch (err) {
    sendJson(res, 500, { ok: false, error: err?.message || 'Internal Server Error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[Backend] DevSphere API running at http://localhost:${PORT}`);
});
