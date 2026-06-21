import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import PostEditorPage from './pages/PostEditorPage.jsx';

function Protected({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

function RedirectFromAuth({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (token) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route
          path="/login"
          element={
            <RedirectFromAuth>
              <LoginPage />
            </RedirectFromAuth>
          }
        />
        <Route
          path="/register"
          element={
            <RedirectFromAuth>
              <RegisterPage />
            </RedirectFromAuth>
          }
        />
        <Route
          path="/"
          element={
            <Protected>
              <BlogPage />
            </Protected>
          }
        />
        <Route
          path="/posts/new"
          element={
            <Protected>
              <PostEditorPage mode="create" />
            </Protected>
          }
        />
        <Route
          path="/posts/:id/edit"
          element={
            <Protected>
              <PostEditorPage mode="edit" />
            </Protected>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

