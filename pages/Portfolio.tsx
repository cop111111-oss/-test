
import React from 'react';
import { Post } from '../types';

interface PortfolioProps {
  posts: Post[];
}

const Portfolio: React.FC<PortfolioProps> = ({ posts }) => {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Portfolio</h1>
          <p className="text-gray-400 text-lg">에너지 효율을 예술로 승화시킨 친환경이지그린의 주요 프로젝트입니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.length > 0 ? (
            posts.map((item) => (
              <div key={item.id} className="group bg-zinc-950 rounded-2xl overflow-hidden border border-white/5 hover:border-[#8A2BE2]/50 transition-all">
                <div className="relative overflow-hidden h-72">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 bg-[#8A2BE2] text-white text-xs font-bold px-3 py-1 rounded-full">
                    ENERGY SAVING
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">
                    {item.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-xs">{item.date}</span>
                    <button className="text-[#8A2BE2] text-sm font-bold flex items-center group-hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-gray-500">
              현재 등록된 포트폴리오가 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
