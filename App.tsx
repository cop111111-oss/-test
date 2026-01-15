
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { INITIAL_SETTINGS, INITIAL_POSTS } from './constants';
import { SiteSettings, Post } from './types';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import News from './pages/News';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('siteSettings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('sitePosts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  useEffect(() => {
    localStorage.setItem('siteSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('sitePosts', JSON.stringify(posts));
  }, [posts]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <ConditionalLayout settings={settings} posts={posts} setSettings={setSettings} setPosts={setPosts}>
          <Routes>
            <Route path="/" element={<Home settings={settings} posts={posts} />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio posts={posts.filter(p => p.category === 'Portfolio')} />} />
            <Route path="/news" element={<News posts={posts.filter(p => p.category === 'News')} />} />
            <Route path="/contact" element={<Contact settings={settings} />} />
            <Route 
              path="/admin/*" 
              element={<Admin settings={settings} setSettings={setSettings} posts={posts} setPosts={setPosts} />} 
            />
          </Routes>
        </ConditionalLayout>
      </div>
    </Router>
  );
};

interface LayoutProps {
  children: React.ReactNode;
  settings: SiteSettings;
  posts: Post[];
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const ConditionalLayout: React.FC<LayoutProps> = ({ children, settings, posts }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar settings={settings} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer settings={settings} />
    </>
  );
};

export default App;
