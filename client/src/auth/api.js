const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000';

function authHeader(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiRegister({ email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message ?? 'Register failed');
  return res.json();
}

export async function apiLogin({ email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message ?? 'Login failed');
  return res.json();
}

export async function apiGetPosts(token) {
  const res = await fetch(`${API_BASE}/api/posts`, {
    headers: { ...authHeader(token) }
  });
  if (!res.ok) throw new Error('Failed to load posts');
  return res.json();
}

export async function apiCreatePost(token, { title, content }) {
  const res = await fetch(`${API_BASE}/api/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify({ title, content })
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message ?? 'Create failed');
  return res.json();
}

export async function apiUpdatePost(token, { id, title, content }) {
  const res = await fetch(`${API_BASE}/api/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify({ title, content })
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message ?? 'Update failed');
  return res.json();
}

export async function apiDeletePost(token, { id }) {
  const res = await fetch(`${API_BASE}/api/posts/${id}`, {
    method: 'DELETE',
    headers: { ...authHeader(token) }
  });
  if (res.status === 204) return;
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message ?? 'Delete failed');
}

