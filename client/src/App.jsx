import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './components/About';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Discover from './components/Discover';
import Login from './components/Login';
import Register from './components/Register';
import { apiRequest } from './api';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    apiRequest('/api/auth/me')
      .then((data) => setUser(data.user || null))
      .catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <BrowserRouter>
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Discover user={user} />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login onAuthSuccess={setUser} />} />
          <Route path="/register" element={<Register onAuthSuccess={setUser} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}