
import React from 'react';
import { Post } from '../types';

interface NewsProps {
  posts: Post[];
}

const News: React.FC<NewsProps> = ({ posts }) => {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Energy News</h1>
          <p className="text-gray-400 text-lg">제로에너지 트렌드와 친환경이지그린의 활동 소식을 전해드립니다.</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.id} className="group flex flex-col md:flex-row gap-8 bg-zinc-900/30 p-6 rounded-3xl border border-white/5 hover:bg-zinc-900/50 transition-all">
                <div className="md:w-1/3 h-48 overflow-hidden rounded-2xl">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="md:w-2/3 flex flex-col justify-center">
                  <span className="text-[#8A2BE2] text-xs font-bold mb-2 uppercase tracking-widest">{post.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#8A2BE2] transition-colors">{post.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="flex items-center text-gray-600 text-xs">
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {post.date}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-500">
              최근 소식이 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default News;
