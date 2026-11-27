import { readDatabase, writeDatabase, sendJson, readJsonBody } from '../controllers/dbController.mjs';

export async function handleCmsRoutes(req, res, pathname) {
  if (pathname === '/api/cms' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, siteContent: db.siteContent || {} });
  }

  if (pathname === '/api/cms' && (req.method === 'PUT' || req.method === 'PATCH')) {
    const body = await readJsonBody(req);
    const db = readDatabase();
    db.siteContent = { ...(db.siteContent || {}), ...body };
    writeDatabase(db);
    return sendJson(res, 200, { ok: true, siteContent: db.siteContent });
  }

  if (pathname === '/api/live-users' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, liveUsers: db.liveUsers || [] });
  }

  if (pathname === '/api/live-users' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const db = readDatabase();
    const list = db.liveUsers || [];
    const idx = list.findIndex((s) => s.id === body.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...body };
    } else {
      list.unshift(body);
    }
    db.liveUsers = list.slice(0, 25);
    writeDatabase(db);
    return sendJson(res, 200, { ok: true, liveUsers: db.liveUsers });
  }

  return false;
}
