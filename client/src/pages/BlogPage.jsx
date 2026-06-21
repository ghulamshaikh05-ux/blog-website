import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiDeletePost, apiGetPosts } from '../auth/api.js';
import { useAuth } from '../auth/AuthContext.jsx';

export default function BlogPage() {
  const { token, logout } = useAuth();
  const nav = useNavigate();

  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const canEdit = (p) => p.authorId === undefined ? true : true; // server doesn’t include authorId? it does include.

  const reload = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiGetPosts(token);
      setPosts(data.posts ?? []);
    } catch (err) {
      setError(err.message ?? 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onDelete(id) {
    if (!confirm('Delete this post?')) return;
    try {
      await apiDeletePost(token, { id });
      await reload();
    } catch (err) {
      setError(err.message ?? 'Delete failed');
    }
  }

  return (
    <div style={{ maxWidth: 860, margin: '30px auto', padding: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <div>
          <h2 style={{ margin: 0 }}>My Blog</h2>
          <div style={{ opacity: 0.7, fontSize: 13 }}>JWT protected CRUD</div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link to="/posts/new">+ New</Link>
          <button
            onClick={() => {
              logout();
              nav('/login');
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {error ? <div style={{ color: 'crimson', marginBottom: 12 }}>{error}</div> : null}
      {loading ? <div>Loading posts...</div> : null}

      {!loading && posts.length === 0 ? <div>No posts yet.</div> : null}

      <div style={{ display: 'grid', gap: 12 }}>
        {posts.map((p) => (
          <article key={p.id} style={{ border: '1px solid #ddd', borderRadius: 10, padding: 14 }}>
            <h3 style={{ marginTop: 0 }}>{p.title}</h3>
            <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>{p.content}</p>
            <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
              <Link to={`/posts/${p.id}/edit`}>Edit</Link>
              <button onClick={() => onDelete(p.id)} style={{ color: 'crimson' }}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

