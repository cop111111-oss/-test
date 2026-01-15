
import { Post, SiteSettings, VisitorStat } from './types';

export const INITIAL_SETTINGS: SiteSettings = {
  brandName: "친환경이지그린",
  primaryColor: "#8A2BE2",
  heroTitle: "에너지 효율을 높이는 혁신적인 그린리모델링 솔루션",
  heroSubtitle: "지속 가능한 미래를 위한 제로에너지 빌딩의 시작, 친환경이지그린이 함께합니다.",
  contactEmail: "info@easygreen.co.kr",
  contactPhone: "02-1234-5678",
  address: "서울특별시 강남구 테헤란로 123, 에너지빌딩 7층"
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    title: '강남 에코 타워 그린리모델링 프로젝트',
    category: 'Portfolio',
    description: '노후된 오피스 빌딩의 에너지 성능을 40% 개선한 통합 솔루션',
    content: '고성능 단열재와 고효율 창호를 도입하여 건물의 에너지 소비를 획기적으로 줄였습니다.',
    imageUrl: 'https://picsum.photos/seed/building1/800/600',
    date: '2024-03-15'
  },
  {
    id: '2',
    title: '제3회 제로에너지 빌딩 혁신상 수상',
    category: 'News',
    description: '친환경이지그린의 독자적인 ZEB 기술력이 대외적으로 인정받았습니다.',
    content: '에너지 진단부터 시공까지 전 과정에서의 전문성을 높게 평가받았습니다.',
    imageUrl: 'https://picsum.photos/seed/award/800/600',
    date: '2024-02-28'
  },
  {
    id: '3',
    title: '송파 스마트 에너지 아파트 단지 조성',
    category: 'Portfolio',
    description: '주거 단지 내 스마트 그리드 시스템 및 태양광 패널 설치 완료',
    content: '세대별 에너지 모니터링 시스템을 구축하여 관리비를 평균 25% 절감했습니다.',
    imageUrl: 'https://picsum.photos/seed/building2/800/600',
    date: '2024-01-10'
  }
];

export const MOCK_STATS: VisitorStat[] = [
  { date: 'Mon', visitors: 120 },
  { date: 'Tue', visitors: 150 },
  { date: 'Wed', visitors: 200 },
  { date: 'Thu', visitors: 180 },
  { date: 'Fri', visitors: 250 },
  { date: 'Sat', visitors: 300 },
  { date: 'Sun', visitors: 280 },
];
