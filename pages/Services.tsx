
import React from 'react';

const Services: React.FC = () => {
  const serviceList = [
    {
      id: '01',
      title: '그린리모델링 통합 솔루션',
      content: '창호 교체, 외벽 단열 보강, 고효율 냉난방 설비 도입 등을 통해 노후 건물의 가치를 높이고 에너지 효율을 1등급 수준으로 개선합니다.',
      features: ['고성능 단열 시스템', '스마트 창호', '폐열 회수 환기 장치']
    },
    {
      id: '02',
      title: '건물 에너지 진단 및 컨설팅',
      content: '열화상 카메라 및 풍량 측정기 등 전문 계측 장비를 동원하여 육안으로 확인 불가능한 에너지 누출을 정밀하게 분석합니다.',
      features: ['정밀 열화상 진단', '기밀 성능 측정 (Blower Door Test)', '에너지 소비 패턴 분석']
    },
    {
      id: '03',
      title: '제로에너지빌딩(ZEB) 컨설팅',
      content: '신축 건축물의 에너지 자립률 20% 이상을 달성하여 ZEB 인증을 획득할 수 있도록 설계 초기 단계부터 통합적인 컨설팅을 제공합니다.',
      features: ['에너지 시뮬레이션 (ECO2)', 'BEMS 구축 지원', '태양광/지열 최적 설계']
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Our Specialties</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
            친환경이지그린만의 독보적인 기술력으로 완성하는 에너지 자립형 미래 건축 솔루션
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {serviceList.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col lg:flex-row gap-12 p-8 md:p-16 bg-zinc-950 border border-white/5 rounded-3xl transition-all hover:border-[#8A2BE2]/30 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-1/2 flex flex-col justify-center">
                <span className="text-5xl font-black text-white/5 mb-4">{service.id}</span>
                <h2 className="text-3xl font-bold text-white mb-6">{service.title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">{service.content}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center text-gray-300">
                      <div className="w-1.5 h-1.5 bg-[#8A2BE2] rounded-full mr-3" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2">
                <img 
                  src={`https://picsum.photos/seed/service${index}/800/500`} 
                  alt={service.title} 
                  className="w-full h-full object-cover rounded-2xl shadow-xl border border-white/10"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
