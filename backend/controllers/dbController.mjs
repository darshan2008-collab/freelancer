import fs from 'fs';
import { STORE_PATH, seedDatabase } from '../../database/seed.mjs';

export function readDatabase() {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return seedDatabase(false);
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return seedDatabase(false);
  }
}

export function writeDatabase(db) {
  const nextDb = {
    ...db,
    meta: {
      ...(db.meta || {}),
      updatedAt: new Date().toISOString(),
    },
  };
  fs.writeFileSync(STORE_PATH, JSON.stringify(nextDb, null, 2), 'utf8');
  return nextDb;
}

export function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(payload));
}

export function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    const maxBytes = 15 * 1024 * 1024; // 15MB limit for base64 photos

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });

    req.on('error', reject);
  });
}
