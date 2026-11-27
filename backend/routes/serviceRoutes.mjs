import { readDatabase, writeDatabase, sendJson, readJsonBody } from '../controllers/dbController.mjs';

export async function handleServiceRoutes(req, res, pathname) {
  if (pathname === '/api/services' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, categories: db.serviceCategories || [] });
  }

  if (pathname === '/api/services' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const db = readDatabase();
    const slug = (body.name || 'service').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newService = {
      ...body,
      id: body.id || `cat-${Date.now()}`,
      slug: body.slug || slug,
      projectCount: 0,
      freelancerCount: 7,
      avgHourlyRate: 0,
    };
    db.serviceCategories = [...(db.serviceCategories || []), newService];
    writeDatabase(db);
    return sendJson(res, 201, { ok: true, category: newService });
  }

  if (pathname.startsWith('/api/services/') && (req.method === 'PUT' || req.method === 'PATCH')) {
    const id = pathname.replace('/api/services/', '');
    const body = await readJsonBody(req);
    const db = readDatabase();
    db.serviceCategories = (db.serviceCategories || []).map((c) => (c.id === id ? { ...c, ...body } : c));
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname.startsWith('/api/services/') && req.method === 'DELETE') {
    const id = pathname.replace('/api/services/', '');
    const db = readDatabase();
    db.serviceCategories = (db.serviceCategories || []).filter((c) => c.id !== id);
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  return false;
}
