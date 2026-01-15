
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SiteSettings, Post } from '../types';
import { MOCK_STATS } from '../constants';

interface AdminProps {
  settings: SiteSettings;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const Admin: React.FC<AdminProps> = ({ settings, setSettings, posts, setPosts }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate('/');
  };

  const navItems = [
    { name: '대시보드', path: '/admin' },
    { name: '사이트 설정', path: '/admin/settings' },
    { name: '게시글 관리', path: '/admin/posts' },
  ];

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-950 border-r border-white/10 flex flex-col">
        <div className="p-8">
          <Link to="/" className="text-xl font-black tracking-tighter">
            <span className="text-[#8A2BE2]">CMS</span> 대시보드
          </Link>
        </div>
        <nav className="flex-grow px-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-3 mb-2 rounded-xl text-sm font-medium transition-all ${
                location.pathname === item.path ? 'bg-[#8A2BE2] text-white' : 'text-gray-400 hover:bg-zinc-900'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors text-left"
          >
            ← 메인으로 가기
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto bg-black p-8">
        <Routes>
          <Route path="/" element={<DashboardView posts={posts} />} />
          <Route path="/settings" element={<SettingsView settings={settings} setSettings={setSettings} />} />
          <Route path="/posts" element={<PostsView posts={posts} setPosts={setPosts} />} />
        </Routes>
      </main>
    </div>
  );
};

// --- Sub-Views ---

const DashboardView: React.FC<{ posts: Post[] }> = ({ posts }) => (
  <div className="max-w-5xl">
    <h2 className="text-3xl font-black mb-10">환영합니다, 관리자님!</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
        <p className="text-gray-500 text-sm mb-2">총 게시글</p>
        <p className="text-4xl font-black">{posts.length}</p>
      </div>
      <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
        <p className="text-gray-500 text-sm mb-2">오늘 방문자</p>
        <p className="text-4xl font-black text-[#8A2BE2]">1,280</p>
      </div>
      <div className="bg-zinc-900 p-6 rounded-2xl border border-white/5">
        <p className="text-gray-500 text-sm mb-2">새 문의사항</p>
        <p className="text-4xl font-black text-green-500">5</p>
      </div>
    </div>

    <div className="bg-zinc-950 p-8 rounded-3xl border border-white/5">
      <h3 className="text-xl font-bold mb-6">주간 방문자 통계</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MOCK_STATS}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="date" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }}
              itemStyle={{ color: '#8A2BE2' }}
            />
            <Bar dataKey="visitors" fill="#8A2BE2" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const SettingsView: React.FC<{ settings: SiteSettings; setSettings: React.Dispatch<React.SetStateAction<SiteSettings>> }> = ({ settings, setSettings }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-black mb-10">사이트 기본 설정</h2>
      <div className="space-y-6 bg-zinc-900 p-8 rounded-3xl">
        <div>
          <label className="block text-gray-400 text-sm mb-2">브랜드명</label>
          <input 
            name="brandName"
            value={settings.brandName}
            onChange={handleChange}
            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#8A2BE2] outline-none"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-2">히어로 제목</label>
          <textarea 
            name="heroTitle"
            value={settings.heroTitle}
            onChange={handleChange}
            rows={2}
            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#8A2BE2] outline-none"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm mb-2">히어로 부제목</label>
          <textarea 
            name="heroSubtitle"
            value={settings.heroSubtitle}
            onChange={handleChange}
            rows={3}
            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#8A2BE2] outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">대표 전화</label>
            <input 
              name="contactPhone"
              value={settings.contactPhone}
              onChange={handleChange}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#8A2BE2] outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">대표 이메일</label>
            <input 
              name="contactEmail"
              value={settings.contactEmail}
              onChange={handleChange}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#8A2BE2] outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const PostsView: React.FC<{ posts: Post[]; setPosts: React.Dispatch<React.SetStateAction<Post[]>> }> = ({ posts, setPosts }) => {
  const [newPost, setNewPost] = useState<Partial<Post>>({ category: 'Portfolio', imageUrl: 'https://picsum.photos/seed/new/800/600' });

  const addPost = () => {
    if (!newPost.title || !newPost.content) return;
    const post: Post = {
      id: Date.now().toString(),
      title: newPost.title || '',
      category: newPost.category as any,
      description: newPost.description || '',
      content: newPost.content || '',
      imageUrl: newPost.imageUrl || '',
      date: new Date().toISOString().split('T')[0]
    };
    setPosts([post, ...posts]);
    setNewPost({ category: 'Portfolio', imageUrl: 'https://picsum.photos/seed/new/800/600' });
  };

  const deletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-5xl">
      <h2 className="text-3xl font-black mb-10">콘텐츠 관리</h2>
      
      {/* Add New Post */}
      <div className="bg-zinc-900 p-8 rounded-3xl mb-12 border border-white/5">
        <h3 className="text-xl font-bold mb-6">새 게시글 작성</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <input 
            placeholder="제목"
            value={newPost.title || ''}
            onChange={e => setNewPost({...newPost, title: e.target.value})}
            className="bg-black border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#8A2BE2]"
          />
          <select 
            value={newPost.category}
            onChange={e => setNewPost({...newPost, category: e.target.value as any})}
            className="bg-black border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#8A2BE2]"
          >
            <option value="Portfolio">Portfolio</option>
            <option value="News">News</option>
          </select>
        </div>
        <textarea 
          placeholder="간단 설명"
          value={newPost.description || ''}
          onChange={e => setNewPost({...newPost, description: e.target.value})}
          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 mb-6 outline-none focus:border-[#8A2BE2]"
        />
        <textarea 
          placeholder="상세 내용"
          rows={5}
          value={newPost.content || ''}
          onChange={e => setNewPost({...newPost, content: e.target.value})}
          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 mb-6 outline-none focus:border-[#8A2BE2]"
        />
        <button 
          onClick={addPost}
          className="bg-[#8A2BE2] px-8 py-3 rounded-xl font-bold hover:bg-[#9d47ed] transition-all"
        >
          저장하기
        </button>
      </div>

      {/* Post List */}
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="bg-zinc-950 p-6 rounded-2xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center">
              <img src={post.imageUrl} className="w-16 h-16 rounded-lg object-cover mr-6" />
              <div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 inline-block ${post.category === 'Portfolio' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-[#8A2BE2]'}`}>
                  {post.category}
                </span>
                <h4 className="font-bold">{post.title}</h4>
                <p className="text-gray-500 text-xs">{post.date}</p>
              </div>
            </div>
            <button 
              onClick={() => deletePost(post.id)}
              className="text-red-500 hover:text-red-400 font-bold text-sm"
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
