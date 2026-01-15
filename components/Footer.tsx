
import React from 'react';
import { Link } from 'react-router-dom';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
}

const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-black text-white tracking-tighter mb-4 block">
              친환경<span className="text-[#8A2BE2]">이지그린</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              최첨단 에너지 진단 및 그린리모델링 기술을 통해 탄소 중립 시대를 선도하는 건물 에너지 컨설팅 전문 기업입니다.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:text-[#8A2BE2] transition-colors">
                <i className="fab fa-instagram"></i>
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:text-[#8A2BE2] transition-colors">
                <i className="fas fa-comment"></i>
                <span className="sr-only">KakaoTalk</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:text-[#8A2BE2] transition-colors">
                <i className="fas fa-blog"></i>
                <span className="sr-only">Blog</span>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6">고객 센터</h3>
            <ul className="space-y-4 text-gray-400">
              <li>{settings.contactPhone}</li>
              <li>{settings.contactEmail}</li>
              <li>{settings.address}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">바로가기</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/portfolio" className="hover:text-white">포트폴리오</Link></li>
              <li><Link to="/services" className="hover:text-white">기술 소개</Link></li>
              <li><Link to="/admin" className="hover:text-gray-500 text-xs">관리자 로그인</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>© 2024 친환경이지그린. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
