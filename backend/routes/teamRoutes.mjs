import { readDatabase, writeDatabase, sendJson, readJsonBody } from '../controllers/dbController.mjs';

export async function handleTeamRoutes(req, res, pathname) {
  // Team Members CRUD
  if (pathname === '/api/team' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, teamMembers: db.teamMembers || [] });
  }

  if (pathname === '/api/team' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const db = readDatabase();
    const newMember = {
      ...body,
      id: body.id || `team-${Date.now()}`,
      assignedProjectsCount: 0,
    };
    db.teamMembers = [newMember, ...(db.teamMembers || [])];
    writeDatabase(db);
    return sendJson(res, 201, { ok: true, member: newMember });
  }

  if (pathname.startsWith('/api/team/') && (req.method === 'PUT' || req.method === 'PATCH')) {
    const id = pathname.replace('/api/team/', '');
    const body = await readJsonBody(req);
    const db = readDatabase();
    db.teamMembers = (db.teamMembers || []).map((m) => (m.id === id ? { ...m, ...body } : m));
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname.startsWith('/api/team/') && req.method === 'DELETE') {
    const id = pathname.replace('/api/team/', '');
    const db = readDatabase();
    db.teamMembers = (db.teamMembers || []).filter((m) => m.id !== id);
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  // Team Tasks CRUD
  if (pathname === '/api/tasks' && req.method === 'GET') {
    const db = readDatabase();
    return sendJson(res, 200, { ok: true, teamTasks: db.teamTasks || [] });
  }

  if (pathname === '/api/tasks' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const db = readDatabase();
    const newTask = {
      ...body,
      id: body.id || `task-${Date.now()}`,
      status: body.status || 'Pending',
      createdAt: body.createdAt || 'Just now',
    };
    db.teamTasks = [newTask, ...(db.teamTasks || [])];
    writeDatabase(db);
    return sendJson(res, 201, { ok: true, task: newTask });
  }

  if (pathname.startsWith('/api/tasks/') && (req.method === 'PUT' || req.method === 'PATCH')) {
    const id = pathname.replace('/api/tasks/', '');
    const body = await readJsonBody(req);
    const db = readDatabase();
    db.teamTasks = (db.teamTasks || []).map((t) => (t.id === id ? { ...t, ...body } : t));
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname.startsWith('/api/tasks/') && req.method === 'DELETE') {
    const id = pathname.replace('/api/tasks/', '');
    const db = readDatabase();
    db.teamTasks = (db.teamTasks || []).filter((t) => t.id !== id);
    writeDatabase(db);
    return sendJson(res, 200, { ok: true });
  }

  return false;
}
