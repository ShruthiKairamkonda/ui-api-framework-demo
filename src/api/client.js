// Minimal API client pattern: base URL from env, auth header injection, schema assert helper
async function get(path) {
  const res = await fetch(`${process.env.BASE_URL}${path}`, { headers: { Authorization: `Bearer ${process.env.TOKEN || ''}` } });
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status}`);
  return res.json();
}
module.exports = { get };
