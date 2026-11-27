import { readDatabase, writeDatabase, sendJson, readJsonBody } from '../controllers/dbController.mjs';

export async function handleProjectRoutes(req, res, pathname) {
  if (pathname === '/api/projects' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, projects: db.projects || [] });
  }

  if (pathname === '/api/projects' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const db = readDatabase();
    const newProject = {
      ...body,
      id: body.id || `proj-${Date.now()}`,
      status: body.status || 'Pending',
      createdAt: body.createdAt || 'Just now',
    };
    db.projects = [newProject, ...(db.projects || [])];
    writeDatabase(db);
    return sendJson(res, 201, { ok: true, project: newProject });
  }

  if (pathname.startsWith('/api/projects/') && (req.method === 'PUT' || req.method === 'PATCH')) {
    const id = pathname.replace('/api/projects/', '');
    const body = await readJsonBody(req);
    const db = readDatabase();
    db.projects = (db.projects || []).map((p) => (p.id === id ? { ...p, ...body } : p));
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/reviews' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, reviews: db.reviews || [] });
  }

  if (pathname === '/api/reviews' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const db = readDatabase();
    const newReview = {
      ...body,
      id: body.id || `rev-${Date.now()}`,
      date: body.date || 'Just now',
    };
    db.reviews = [newReview, ...(db.reviews || [])];
    writeDatabase(db);
    return sendJson(res, 201, { ok: true, review: newReview });
  }

  return false;
}
