import { URL } from 'url';
import { readDatabase, writeDatabase, sendJson, readJsonBody } from '../controllers/dbController.mjs';

const GOOGLE_CLIENT_ID =
  process.env.GOOGLE_CLIENT_ID ||
  '62402966283-ohmg4v5rqaoe6majon8riqvmg1j0jdhl.apps.googleusercontent.com';
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';

function getRequestOrigin(req) {
  const proto = (req.headers['x-forwarded-proto'] || 'http').toString().split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || 'localhost:5000').toString().split(',')[0].trim();
  return `${proto}://${host}`;
}

export async function handleAuthRoutes(req, res, pathname) {
  // 0A. Google OAuth Initiate
  if (pathname === '/api/auth/google' && req.method === 'GET') {
    const origin = getRequestOrigin(req);

    // If GOOGLE_CLIENT_SECRET is configured, use server-side Authorization Code flow;
    // otherwise seamlessly fall back to Google OAuth 2.0 Implicit Token flow (redirect to /login).
    const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authUrl.searchParams.set('client_id', GOOGLE_CLIENT_ID);
    if (GOOGLE_CLIENT_SECRET) {
      authUrl.searchParams.set('redirect_uri', `${origin}/api/auth/google/callback`);
      authUrl.searchParams.set('response_type', 'code');
    } else {
      authUrl.searchParams.set('redirect_uri', `${origin}/login`);
      authUrl.searchParams.set('response_type', 'token');
    }
    authUrl.searchParams.set('scope', 'openid email profile');
    authUrl.searchParams.set('prompt', 'select_account');

    res.writeHead(302, { Location: authUrl.toString() });
    res.end();
    return;
  }

  // 0B. Google OAuth Callback
  if (pathname === '/api/auth/google/callback' && req.method === 'GET') {
    const origin = getRequestOrigin(req);
    const fullUrl = new URL(req.url || '/', origin);
    const code = fullUrl.searchParams.get('code');
    const oauthError = fullUrl.searchParams.get('error');

    if (oauthError || !code) {
      res.writeHead(302, {
        Location: `${origin}/login?google_error=${encodeURIComponent(oauthError || 'Google sign-in was cancelled.')}`,
      });
      res.end();
      return;
    }

    try {
      const redirectUri = `${origin}/api/auth/google/callback`;
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id: GOOGLE_CLIENT_ID,
          client_secret: GOOGLE_CLIENT_SECRET,
          redirect_uri: redirectUri,
          grant_type: 'authorization_code',
        }),
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok || !tokenData.access_token) {
        throw new Error(tokenData.error_description || tokenData.error || 'Token exchange failed');
      }

      const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      });
      const googleUser = await userRes.json();
      if (!userRes.ok || !googleUser.email) {
        throw new Error('Failed to fetch Google user profile');
      }

      const db = readDatabase();
      const emailLower = googleUser.email.trim().toLowerCase();
      let existing = (db.clients || []).find((c) => (c.email || '').toLowerCase() === emailLower);
      if (!existing) {
        existing = {
          id: `client-${Date.now()}`,
          name: googleUser.name || emailLower.split('@')[0],
          email: googleUser.email.trim(),
          password: '',
          role: 'client',
          company: 'Google Verified Client',
          avatar: googleUser.picture || '',
          title: 'Project Client',
          location: 'India',
          rating: 5.0,
          spent: 0,
          completedProjects: 0,
          verified: true,
          joinedDate: 'Just now',
        };
        db.clients = [existing, ...(db.clients || [])];
        writeDatabase(db);
      }

      const payload = Buffer.from(
        JSON.stringify({
          name: existing.name,
          email: existing.email,
          avatar: googleUser.picture || existing.avatar || '',
        }),
        'utf-8'
      ).toString('base64url');

      res.writeHead(302, { Location: `${origin}/login?google_auth=${payload}` });
      res.end();
      return;
    } catch (err) {
      res.writeHead(302, {
        Location: `${origin}/login?google_error=${encodeURIComponent(err?.message || 'Google authentication failed')}`,
      });
      res.end();
      return;
    }
  }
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
