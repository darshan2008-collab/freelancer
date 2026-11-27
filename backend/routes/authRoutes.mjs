import { readDatabase, writeDatabase, sendJson, readJsonBody } from '../controllers/dbController.mjs';

export async function handleAuthRoutes(req, res, pathname) {
  if (pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const identifier = (body.identifier || '').trim().toLowerCase();
    const password = (body.password || '').trim();
    const db = readDatabase();

    // 1. Single Master Super Admin
    if (
      (identifier === db.superAdmin.username.toLowerCase() || identifier === db.superAdmin.email.toLowerCase()) &&
      password === db.superAdmin.password
    ) {
      return sendJson(res, 200, { ok: true, role: 'superadmin', user: db.superAdmin });
    }

    // 2. Team Member Admin
    const member = (db.teamMembers || []).find((m) => {
      const uname = (m.username || '').toLowerCase();
      const email = (m.email || '').toLowerCase();
      return (identifier === uname || (email && identifier === email)) && password === (m.password || '');
    });
    if (member) {
      return sendJson(res, 200, { ok: true, role: 'team', member });
    }

    // 3. Registered Client
    const client = (db.clients || []).find((c) => (c.email || '').toLowerCase() === identifier);
    if (client) {
      if (!client.password || client.password === password) {
        return sendJson(res, 200, { ok: true, role: 'client', user: client });
      }
      return sendJson(res, 401, { ok: false, error: 'Incorrect password' });
    }

    return sendJson(res, 404, { ok: false, error: 'Account not found' });
  }

  if (pathname === '/api/auth/signup' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const email = (body.email || '').trim().toLowerCase();
    const db = readDatabase();

    if (!body.name || !email || !body.password) {
      return sendJson(res, 400, { ok: false, error: 'Name, email and password are required' });
    }

    if ((db.clients || []).some((c) => c.email.toLowerCase() === email)) {
      return sendJson(res, 409, { ok: false, error: 'Email already registered' });
    }

    const newClient = {
      id: `client-${Date.now()}`,
      name: body.name.trim(),
      email: body.email.trim(),
      password: body.password,
      role: 'client',
      company: (body.company || '').trim() || 'Independent Client',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
      title: 'Project Client',
      location: 'India',
      rating: 5.0,
      spent: 0,
      completedProjects: 0,
      verified: true,
      joinedDate: 'Just now',
    };

    db.clients = [newClient, ...(db.clients || [])];
    writeDatabase(db);
    return sendJson(res, 201, { ok: true, user: newClient });
  }

  return false;
}
