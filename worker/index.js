const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Pin',
};

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  ...CORS_HEADERS,
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function getExpectedPin(env) {
  return (env && env.ADMIN_PIN && String(env.ADMIN_PIN).trim()) || 'admin123';
}

function isAuthorized(request, env) {
  const pin = (request.headers.get('X-Admin-Pin') || '').trim();
  return Boolean(pin) && pin === getExpectedPin(env);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'OPTIONS' && pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({ ok: true, service: 'ngebangunrumah-com' });
    }

    if (pathname === '/api/auth/verify' && request.method === 'POST') {
      try {
        const body = await request.json();
        const pin = String(body?.pin || '').trim();
        if (pin && pin === getExpectedPin(env)) {
          return jsonResponse({ ok: true });
        }
        return jsonResponse({ ok: false, error: 'Password admin salah.' }, 401);
      } catch {
        return jsonResponse({ ok: false, error: 'Request tidak valid.' }, 400);
      }
    }

    if (pathname === '/api/projects') {
      if (request.method === 'GET') {
        const raw = await env.CONTENT_KV.get('projects', 'text');
        if (!raw) {
          return jsonResponse({ items: null, source: 'empty' });
        }
        try {
          const items = JSON.parse(raw);
          return jsonResponse({ items: Array.isArray(items) ? items : null, source: 'kv' });
        } catch {
          return jsonResponse({ items: null, source: 'corrupt' });
        }
      }

      if (request.method === 'PUT') {
        if (!isAuthorized(request, env)) {
          return jsonResponse({ ok: false, error: 'Tidak memiliki izin admin.' }, 401);
        }
        try {
          const body = await request.json();
          const items = Array.isArray(body) ? body : body?.items;
          if (!Array.isArray(items)) {
            return jsonResponse({ ok: false, error: 'Format data proyek harus berupa array.' }, 400);
          }
          await env.CONTENT_KV.put('projects', JSON.stringify(items));
          return jsonResponse({ ok: true, count: items.length });
        } catch (err) {
          console.error(JSON.stringify({ event: 'save_projects_error', error: String(err) }));
          return jsonResponse({ ok: false, error: 'Gagal menyimpan data proyek ke Cloudflare KV.' }, 500);
        }
      }

      return jsonResponse({ ok: false, error: 'Method tidak didukung.' }, 405);
    }

    if (pathname === '/api/testimonials') {
      if (request.method === 'GET') {
        const raw = await env.CONTENT_KV.get('testimonials', 'text');
        if (!raw) {
          return jsonResponse({ items: null, source: 'empty' });
        }
        try {
          const items = JSON.parse(raw);
          return jsonResponse({ items: Array.isArray(items) ? items : null, source: 'kv' });
        } catch {
          return jsonResponse({ items: null, source: 'corrupt' });
        }
      }

      if (request.method === 'PUT') {
        if (!isAuthorized(request, env)) {
          return jsonResponse({ ok: false, error: 'Tidak memiliki izin admin.' }, 401);
        }
        try {
          const body = await request.json();
          const items = Array.isArray(body) ? body : body?.items;
          if (!Array.isArray(items)) {
            return jsonResponse({ ok: false, error: 'Format data testimoni harus berupa array.' }, 400);
          }
          await env.CONTENT_KV.put('testimonials', JSON.stringify(items));
          return jsonResponse({ ok: true, count: items.length });
        } catch (err) {
          console.error(JSON.stringify({ event: 'save_testimonials_error', error: String(err) }));
          return jsonResponse({ ok: false, error: 'Gagal menyimpan data testimoni ke Cloudflare KV.' }, 500);
        }
      }

      return jsonResponse({ ok: false, error: 'Method tidak didukung.' }, 405);
    }

    if (pathname.startsWith('/api/')) {
      return jsonResponse({ ok: false, error: 'Endpoint tidak ditemukan.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
