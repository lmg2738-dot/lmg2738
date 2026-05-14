export interface CareerItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface ProfileData {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  avatar: string; // Base64
  keywords: string[];
  career: CareerItem[];
  showContact: {
    email: boolean;
    phone: boolean;
    website: boolean;
  };
  updatedAt: number;
}

export const DEFAULT_PROFILE: ProfileData = {
  id: "default",
  name: "홍길동",
  title: "시니어 프로덕트 디자이너",
  bio: "10년 이상의 경험을 바탕으로 기능적이고 아름다운 디지털 제품을 만드는 데 열정을 다하고 있습니다.",
  email: "hello@honggildong.com",
  phone: "+82 10-1234-5678",
  website: "honggildong.com",
  location: "대한민국 서울",
  avatar: "",
  keywords: ["프로덕트 디자인", "React", "Next.js", "UI/UX"],
  career: [
    {
      id: "1",
      organization: "테크 이노베이터",
      role: "시니어 디자이너",
      period: "2020 - 현재",
      description: "핵심 제품 기능의 디자인 팀을 리드함. UX 리디자인을 통해 사용자 유지율을 25% 개선함.",
    },
    {
      id: "2",
      organization: "크리에이티브 스튜디오",
      role: "UI 디자이너",
      period: "2017 - 2020",
      description: "글로벌 클라이언트를 위한 20개 이상의 고품질 웹 애플리케이션 구축.",
    }
  ],
  showContact: {
    email: true,
    phone: true,
    website: true,
  },
  updatedAt: Date.now()
};
