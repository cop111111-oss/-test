
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#8A2BE2] font-bold tracking-widest uppercase mb-4 block">Our Identity</span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
              지속 가능한 공간을 위한<br />혁신의 중심
            </h1>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              친환경이지그린은 단순히 건물을 고치는 것을 넘어, 미래 세대를 위한 지속 가능한 가치를 설계합니다. 최첨단 빌딩 정보 모델링(BIM)과 실시간 에너지 시뮬레이션을 통해 건물의 숨겨진 에너지 손실을 찾아내고, 최적화된 그린 솔루션을 제공합니다.
            </p>
            <div className="space-y-6">
              {[
                { label: "Expertise", text: "건물에너지평가사 및 숙련된 시공 기술팀 보유" },
                { label: "Innovation", text: "독자적인 에너지 시뮬레이션 알고리즘 활용" },
                { label: "Trust", text: "100여 건 이상의 국책 사업 및 대형 빌딩 컨설팅 실적" }
              ].map((item, i) => (
                <div key={i} className="flex items-start">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-[#8A2BE2] flex-shrink-0 mr-4 font-bold">
                    0{i+1}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.label}</h4>
                    <p className="text-gray-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-[#8A2BE2]/30 rounded-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
              alt="Office" 
              className="relative z-10 w-full rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
