const hash = async text => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));

const passwordFrom = header => {
  const [type, data] = (header || '').split(' ');
  if (type.toLowerCase() !== 'basic' || !data) return null;
  try {
    const text = new TextDecoder().decode(Uint8Array.from(atob(data), c => c.charCodeAt(0)));
    return text.includes(':') ? text.slice(text.indexOf(':') + 1) : null;
  } catch { return null; }
};

export async function onRequest({ request, env, next }) {
  const headers = { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };
  if (!env.SITE_PASSWORD) return new Response('Сайт закрыт: пароль не задан.', { status: 503, headers });

  const given = passwordFrom(request.headers.get('Authorization'));
  const [a, b] = await Promise.all([hash(given ?? ''), hash(env.SITE_PASSWORD)]);
  const same = a.reduce((diff, x, i) => diff | (x ^ b[i]), 0) === 0;
  if (given === null || !same) return new Response('Нужен пароль.', { status: 401, headers: { ...headers, 'WWW-Authenticate': 'Basic realm="CIEI", charset="UTF-8"' } });

  if (/^\/+(functions|\.)/i.test(decodeURIComponent(new URL(request.url).pathname))) return new Response('Не найдено.', { status: 404, headers });

  const page = await next(), response = new Response(page.body, page);
  response.headers.set('Cache-Control', 'private, no-cache');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}