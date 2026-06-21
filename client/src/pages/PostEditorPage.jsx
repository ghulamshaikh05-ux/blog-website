import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiCreatePost, apiGetPosts, apiUpdatePost } from '../auth/api.js';
import { useAuth } from '../auth/AuthContext.jsx';

export default function PostEditorPage({ mode }) {
  const { token } = useAuth();
  const nav = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (mode !== 'edit') return;
    const load = async () => {
      setError('');
      try {
        const data = await apiGetPosts(token);
        const post = (data.posts ?? []).find((p) => p.id === id);
        if (!post) {
          setError('Post not found');
          return;
        }
        setTitle(post.title ?? '');
        setContent(post.content ?? '');
      } catch (e) {
        setError(e.message ?? 'Failed to load post');
      }
    };
    load();
  }, [mode, id, token]);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'create') {
        await apiCreatePost(token, { title, content });
      } else {
        await apiUpdatePost(token, { id, title, content });
      }
      nav('/');
    } catch (err) {
      setError(err.message ?? 'Save failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ maxWidth: 820, margin: '30px auto', padding: 16 }}>
      <h2>{mode === 'create' ? 'Create Post' : 'Edit Post'}</h2>
      {error ? <div style={{ color: 'crimson', marginBottom: 12 }}>{error}</div> : null}
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
        <div>
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%' }} />
        </div>
        <div>
          <label>Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={10} style={{ width: '100%' }} />
        </div>
        <button disabled={submitting}>
          {submitting ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={() => nav('/')} disabled={submitting}>
          Cancel
        </button>
      </form>
    </div>
  );
}

