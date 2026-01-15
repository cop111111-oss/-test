
import React from 'react';
import { SiteSettings } from '../types';

interface ContactProps {
  settings: SiteSettings;
}

const Contact: React.FC<ContactProps> = ({ settings }) => {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-8">Consultation</h1>
            <p className="text-gray-400 text-lg mb-12">
              여러분의 건물을 더욱 건강하고 가치 있게 만드는 방법, 친환경이지그린이 제안해 드립니다. 지금 상담 신청을 남겨주세요.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-[#8A2BE2]">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">대표번호</p>
                  <p className="text-white text-xl font-bold">{settings.contactPhone}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-[#8A2BE2]">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">이메일 주소</p>
                  <p className="text-white text-xl font-bold">{settings.contactEmail}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-[#8A2BE2]">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">오시는 길</p>
                  <p className="text-white text-lg font-bold">{settings.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 p-8 md:p-12 rounded-3xl border border-white/5">
            <form action="https://formspree.io/f/xlggdnqa" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-400 text-sm font-bold mb-2">성함/기업명</label>
                  <input id="name" name="name" type="text" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#8A2BE2]" placeholder="홍길동" />
                </div>
                <div>
                  <label htmlFor="contact" className="block text-gray-400 text-sm font-bold mb-2">연락처</label>
                  <input id="contact" name="contact" type="tel" required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#8A2BE2]" placeholder="010-0000-0000" />
                </div>
              </div>
              <div>
                <label htmlFor="category" className="block text-gray-400 text-sm font-bold mb-2">상담 분류</label>
                <select id="category" name="category" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#8A2BE2]">
                  <option value="green_remodeling">그린리모델링 (주거/비주거)</option>
                  <option value="energy_diagnosis">에너지 진단</option>
                  <option value="zeb_consulting">ZEB 컨설팅</option>
                  <option value="etc">기타 문의</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-400 text-sm font-bold mb-2">문의 상세 내용</label>
                <textarea id="message" name="message" rows={5} required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#8A2BE2]" placeholder="건축물의 위치, 연면적 등을 함께 적어주시면 더욱 정밀한 상담이 가능합니다."></textarea>
              </div>
              
              {/* Formspree redirection after submission (Optional but recommended) */}
              <input type="hidden" name="_subject" value="친환경이지그린 새로운 상담 신청" />
              
              <button type="submit" className="w-full bg-[#8A2BE2] hover:bg-[#9d47ed] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#8A2BE2]/20 active:scale-[0.98]">
                상담 신청 완료하기
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
