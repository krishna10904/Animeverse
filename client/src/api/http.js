// Every request goes through here, so the login token is attached in one place.
export async function request(url, opts = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(url, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const post = (url, obj) => request(url, { method: 'POST', body: JSON.stringify(obj) });
