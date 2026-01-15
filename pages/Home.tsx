
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SiteSettings, Post } from '../types';

interface HomeProps {
  settings: SiteSettings;
  posts: Post[];
}

const Home: React.FC<HomeProps> = ({ settings, posts }) => {
  const portfolioItems = posts.filter(p => p.category === 'Portfolio').slice(0, 3);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse move interaction logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-screen flex items-center overflow-hidden cursor-none md:cursor-default"
      >
        {/* Abstract Background Design Elements */}
        <div className="absolute inset-0 z-0">
          {/* Enhanced Abstract Dark Ribbon/Silk Background Image */}
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
            alt="Abstract Dark Curves" 
            className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-700 ease-out"
            style={{ 
              transform: `scale(1.05) translate(${(mousePos.x - 50) * 0.05}%, ${(mousePos.y - 50) * 0.05}%)` 
            }}
          />
          
          {/* Deep Black Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />

          {/* Interactive Mouse Follow Glow */}
          <div 
            className="absolute pointer-events-none w-[600px] h-[600px] bg-[#8A2BE2]/20 rounded-full filter blur-[120px] transition-all duration-300 ease-out opacity-60"
            style={{ 
              left: `${mousePos.x}%`, 
              top: `${mousePos.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          />

          {/* Static Ambient Glows for Base Depth */}
          <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-[#4B0082]/20 rounded-full filter blur-[100px] animate-pulse" />
          
          {/* Elegant Moving Light Lines */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-1/4 left-[-10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-[#8A2BE2] to-transparent rotate-[15deg] animate-[scan_8s_infinite_linear]" />
            <div className="absolute top-2/3 left-[-10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent rotate-[-10deg] animate-[scan_12s_infinite_linear_reverse]" />
          </div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-10 backdrop-blur-xl animate-fade-in">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8A2BE2] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#8A2BE2]"></span>
              </span>
              <span className="text-[11px] font-black text-gray-200 uppercase tracking-[0.4em]">Future of Energy Efficiency</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.95] mb-10 animate-fade-in-up tracking-tighter">
              {settings.heroTitle.split(' ').map((word, i) => (
                <span key={i} className={`inline-block mr-4 ${word === '혁신적인' || word === '에너지' ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#8A2BE2] to-[#4B0082] drop-shadow-[0_0_30px_rgba(138,43,226,0.3)]' : ''}`}>
                  {word}
                </span>
              ))}
            </h1>
            
            <p className="text-xl md:text-3xl text-gray-400 mb-14 leading-relaxed font-light max-w-2xl border-l-4 border-[#8A2BE2] pl-10 opacity-80 animate-fade-in-delayed">
              {settings.heroSubtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 animate-fade-in-delayed-more">
              <Link 
                to="/contact" 
                className="group relative px-12 py-6 bg-gradient-to-r from-[#8A2BE2] to-[#6A1BB2] text-white rounded-full font-black text-xl text-center transition-all hover:scale-110 shadow-[0_20px_60px_rgba(138,43,226,0.4)] active:scale-95"
              >
                컨설팅 시작하기
              </Link>
              <Link 
                to="/services" 
                className="group px-12 py-6 bg-white/5 backdrop-blur-3xl border border-white/10 hover:border-[#8A2BE2]/50 hover:bg-white/10 text-white rounded-full font-black text-xl text-center transition-all flex items-center justify-center gap-3"
              >
                기술 브리핑
                <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-40">
          <div className="w-[2px] h-20 bg-gradient-to-b from-[#8A2BE2] via-[#8A2BE2]/30 to-transparent relative overflow-hidden rounded-full">
            <div className="absolute top-0 left-0 w-full h-1/3 bg-white animate-[scroll_2.5s_infinite]"></div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-40 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <span className="text-[#8A2BE2] font-black text-xs tracking-[0.6em] uppercase mb-6 block">Solutions</span>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Core Expertise</h2>
            <div className="w-16 h-1 bg-[#8A2BE2] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "그린 리모델링", desc: "노후 건물의 에너지 성능을 극대화하고 쾌적한 주거 환경을 제공합니다.", icon: "🏠", tag: "Retrofit" },
              { title: "에너지 정밀 진단", desc: "전문 계측 장비를 활용하여 건물의 에너지 손실 부위를 정밀 분석합니다.", icon: "🔍", tag: "Diagnosis" },
              { title: "ZEB 토탈 컨설팅", desc: "제로에너지빌딩 등급 확보를 위한 최적의 엔지니어링 설계를 제안합니다.", icon: "🌱", tag: "Consulting" }
            ].map((s, i) => (
              <div key={i} className="group p-14 bg-zinc-900/10 backdrop-blur-2xl border border-white/5 rounded-[4rem] hover:border-[#8A2BE2]/40 transition-all duration-700 hover:-translate-y-4 hover:bg-zinc-900/20">
                <div className="flex justify-between items-start mb-14">
                    <div className="text-7xl group-hover:scale-110 transition-transform duration-500">{s.icon}</div>
                    <span className="text-[10px] font-black text-gray-600 border border-white/5 px-4 py-1.5 rounded-full uppercase tracking-widest group-hover:text-[#8A2BE2] group-hover:border-[#8A2BE2]/20 transition-colors">{s.tag}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-[#8A2BE2] transition-colors">{s.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-light group-hover:text-gray-300 transition-colors">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-40 bg-zinc-950/50 relative overflow-hidden">
        {/* Subtle Decorative Background Text */}
        <div className="absolute top-0 right-0 text-[30vw] font-black text-white/[0.02] leading-none select-none pointer-events-none translate-x-1/4">WORKS</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
            <div className="max-w-2xl">
              <span className="text-[#8A2BE2] font-black text-xs tracking-[0.6em] uppercase mb-6 block">Legacy</span>
              <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter">Portfolios</h2>
              <p className="text-gray-500 font-light text-xl leading-relaxed">친환경이지그린이 실현하는 데이터 중심의 압도적인 성과입니다.</p>
            </div>
            <Link to="/portfolio" className="group text-white font-black flex items-center bg-white/5 px-10 py-5 rounded-full border border-white/10 hover:border-[#8A2BE2]/50 transition-all text-lg">
              프로젝트 전체보기
              <svg className="w-6 h-6 ml-4 group-hover:translate-x-3 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {portfolioItems.map((item) => (
              <div key={item.id} className="group overflow-hidden rounded-[3rem] relative aspect-[4/5] bg-black">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover opacity-60 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-14">
                  <span className="text-[11px] font-black text-[#8A2BE2] uppercase tracking-[0.5em] mb-6">Sustainable Growth</span>
                  <h3 className="text-3xl font-bold text-white mb-6 leading-tight group-hover:text-[#8A2BE2] transition-colors">{item.title}</h3>
                  <div className="max-h-0 group-hover:max-h-24 overflow-hidden transition-all duration-700 ease-in-out">
                    <p className="text-gray-400 text-base font-light leading-relaxed mb-8">
                      {item.description}
                    </p>
                  </div>
                  <div className="w-12 h-1 bg-[#8A2BE2] group-hover:w-full transition-all duration-700" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(200%); opacity: 0; }
        }
        @keyframes scan {
          0% { transform: translateX(-100%) rotate(15deg); }
          100% { transform: translateX(100%) rotate(15deg); }
        }
        .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 1.2s ease-out forwards; }
        .animate-fade-in-delayed { animation: fadeIn 1.5s ease-out 0.5s forwards; opacity: 0; }
        .animate-fade-in-delayed-more { animation: fadeIn 1.5s ease-out 0.8s forwards; opacity: 0; }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Home;
