/**
 * 사이트 전체 설정.
 * 브랜드명, 연락처, 카카오톡 채널 주소, 가격표, 포트폴리오, 후기는 모두 여기서 바꿉니다.
 * "TODO" 표시가 있는 값은 실제 정보로 바꿔야 합니다.
 */

export const site = {
  brand: "그리다",
  brandEn: "GRIDA",
  tagline: "브랜드를 그리는 홈페이지 스튜디오",
  description:
    "홈페이지 제작, 모바일 청첩장, 홈페이지 수정 구독까지. 기획안이 없어도 카톡 한 번으로 시작하세요.",
  // TODO: 카카오톡 채널 1:1 채팅 주소로 바꾸세요. 예) https://pf.kakao.com/_abcde/chat
  kakaoUrl: "https://pf.kakao.com/_TODO/chat",
  // TODO: 실제 연락처로 바꾸세요.
  phone: "010-0000-0000",
  email: "hello@example.com",
  hours: "평일 10:00 - 19:00",
  // TODO: 사업자 정보
  business: {
    owner: "대표자명",
    regNo: "000-00-00000",
  },
};

export const nav = [
  { href: "/portfolio", label: "포트폴리오" },
  { href: "/website", label: "홈페이지 제작" },
  { href: "/wedding", label: "모바일 청첩장" },
  { href: "/subscription", label: "구독 서비스" },
  { href: "/reviews", label: "고객 후기" },
];

/* ---------- 가격 (임시 값: 실제 가격으로 바꾸세요) ---------- */

export type WebPackage = {
  id: "basic" | "standard" | "custom";
  name: string;
  price: number | null; // null = 상담 후 결정
  pages: string;
  days: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const webPackages: WebPackage[] = [
  {
    id: "basic",
    name: "기본형",
    price: 500000,
    pages: "5페이지 이내",
    days: "약 2주",
    summary: "가게·개인 브랜드 소개에 꼭 필요한 만큼",
    features: [
      "PC·모바일 반응형",
      "카톡·전화 문의 버튼",
      "기본 검색 노출 설정",
      "도메인 연결",
      "무료 수정 2회",
    ],
  },
  {
    id: "standard",
    name: "표준형",
    price: 900000,
    pages: "10페이지 이내",
    days: "약 3~4주",
    summary: "게시판과 관리자 화면까지 갖춘 회사 홈페이지",
    features: [
      "기본형 전체 포함",
      "공지·갤러리 게시판",
      "직접 글을 올리는 관리자 화면",
      "스크롤 연출 디자인",
      "무료 수정 3회",
    ],
    featured: true,
  },
  {
    id: "custom",
    name: "맞춤형",
    price: null,
    pages: "범위 협의",
    days: "상담 후 결정",
    summary: "예약·결제·회원 기능이 필요한 사이트",
    features: [
      "표준형 전체 포함",
      "예약·결제·회원가입 등 기능 개발",
      "요구사항 정리 문서 제공",
      "외부 서비스 연동",
    ],
  },
];

export const webExtras = [
  { id: "page", name: "페이지 추가", price: 50000, unit: "1페이지당" },
  { id: "board", name: "게시판 추가", price: 100000, unit: "1개당" },
  { id: "multilang", name: "다국어(영문) 버전", price: 300000, unit: "" },
  { id: "booking", name: "예약 문의 폼", price: 150000, unit: "" },
  { id: "logo", name: "간단한 로고 제작", price: 100000, unit: "" },
] as const;

export const weddingPlans = [
  {
    id: "simple",
    name: "심플",
    price: 50000,
    summary: "꼭 필요한 정보만 깔끔하게",
    features: ["예식 정보·지도", "연락하기·계좌 안내", "사진 10장"],
  },
  {
    id: "premium",
    name: "프리미엄",
    price: 90000,
    summary: "가장 많이 고르는 구성",
    features: ["심플 전체 포함", "사진 30장 갤러리", "방명록", "참석 여부(RSVP) 받기", "배경 음악"],
    featured: true,
  },
  {
    id: "custom",
    name: "맞춤 디자인",
    price: 150000,
    summary: "두 사람만의 디자인으로 새로 제작",
    features: ["프리미엄 전체 포함", "맞춤 디자인", "영상 삽입", "카톡 공유 미리보기 꾸미기"],
  },
] as const;

export const subscriptionPlans = [
  {
    id: "lite",
    name: "라이트",
    price: 30000,
    summary: "가끔 문구나 사진만 바꾸는 분",
    features: ["월 2회 수정", "문구·사진 교체", "영업일 2일 내 반영"],
  },
  {
    id: "basic",
    name: "베이직",
    price: 50000,
    summary: "공지·메뉴·가격이 자주 바뀌는 분",
    features: ["월 5회 수정", "문구·사진·배너 교체", "영업일 1일 내 반영", "월 1회 점검 보고"],
    featured: true,
  },
  {
    id: "pro",
    name: "프로",
    price: 90000,
    summary: "섹션 추가 같은 큰 수정도 필요한 분",
    features: ["월 10회 수정", "섹션 1개 추가(월)", "당일 반영(긴급)", "검색 노출 점검"],
  },
] as const;

/* ---------- 포트폴리오 ----------
 * 실제 작업물은 public/portfolio 폴더에 캡처 사진을 넣고 image 에 경로를 적으세요.
 * image 가 없으면 코드로 그린 샘플 화면이 보입니다. 샘플은 sample: true 로 표시됩니다.
 * 목록 맨 위에 있는 작업물부터 메인 화면에 보입니다.
 */
export type PortfolioItem = {
  id: string;
  title: string;
  kind: "website" | "wedding";
  industry: string;
  summary: string;
  tone: "red" | "yellow" | "blue" | "cream" | "dark";
  image?: string;
  /** 카드에서 보여줄 사진 위치 (기본: 위쪽 가운데) */
  imagePosition?: string;
  url?: string;
  sample: boolean;
};

export const portfolio: PortfolioItem[] = [
  {
    id: "hp-reading",
    title: "해리포터 읽는 영어도서관",
    kind: "website",
    industry: "영어학원·교육",
    summary: "원서 읽기 학원의 소개, 프로그램, 성과, 학부모 후기, 상담 안내",
    tone: "dark",
    image: "/portfolio/hp-reading.webp",
    url: "https://hpreading.com",
    sample: false,
  },
  {
    id: "chaekhim",
    title: "책힘쌤 독서논술국어",
    kind: "website",
    industry: "독서논술·교육",
    summary: "수업 안내, 시간표, 특강, 갤러리, 상담 신청",
    tone: "cream",
    image: "/portfolio/chaekhim.webp",
    imagePosition: "left top",
    sample: false,
  },
  { id: "cafe", title: "동네 카페 브랜드 사이트", kind: "website", industry: "카페·음식점", summary: "메뉴, 매장 사진, 오시는 길을 한 페이지에", tone: "yellow", sample: true },
  { id: "clinic", title: "필라테스 스튜디오", kind: "website", industry: "운동·뷰티", summary: "수업 시간표와 상담 예약 문의", tone: "blue", sample: true },
  { id: "wedding-a", title: "봄날 모바일 청첩장", kind: "wedding", industry: "청첩장", summary: "사진 갤러리와 참석 여부 받기", tone: "cream", sample: true },
  { id: "studio", title: "인테리어 시공사", kind: "website", industry: "건축·인테리어", summary: "시공 사례 게시판과 견적 문의", tone: "dark", sample: true },
  { id: "wedding-b", title: "클래식 모바일 청첩장", kind: "wedding", industry: "청첩장", summary: "흑백 사진과 배경 음악", tone: "red", sample: true },
];

/* ---------- 고객 후기 ----------
 * 실제 고객 후기만 넣으세요. 비어 있으면 "첫 후기를 기다리고 있어요" 화면이 보입니다.
 * 예) { name: "김OO 대표", service: "홈페이지 제작", rating: 5, text: "...", date: "2027-01-10" }
 */
export type Review = {
  name: string;
  service: string;
  rating: number;
  text: string;
  date: string;
};

export const reviews: Review[] = [];

export const process = [
  { title: "카톡 상담", text: "업종, 목적, 원하는 분위기를 편하게 말씀해 주세요. 기획안은 없어도 돼요." },
  { title: "구성안과 무료 시안", text: "메뉴 구성을 정리하고, 첫 화면 시안을 무료로 먼저 보여드려요." },
  { title: "범위·금액 확정", text: "페이지, 기능, 일정, 금액을 확정하고 계약금을 받아요." },
  { title: "제작과 중간 공유", text: "만드는 중간에 화면을 공유하고 의견을 반영해요." },
  { title: "검수 후 공개", text: "도메인을 연결해 공개하고, 사용법과 구독 서비스를 안내해요." },
];

export const faqs = [
  { q: "기획안이 없어도 상담할 수 있나요?", a: "네. 업종과 목적만 알려주시면 메뉴 구성부터 함께 정리해 드려요." },
  { q: "무료 시안은 정말 무료인가요?", a: "네. 계약 전에 첫 화면 시안을 무료로 보여드리고, 마음에 드실 때 진행해요." },
  { q: "제작 후 매달 내는 비용이 있나요?", a: "필수 비용은 도메인 비용(연 1.5~2만 원 정도)뿐이에요. 수정이 자주 필요하시면 구독 서비스를 선택하실 수 있어요." },
  { q: "구독을 해지하면 홈페이지는 어떻게 되나요?", a: "홈페이지는 그대로 유지돼요. 해지 후에는 수정이 필요할 때마다 건별로 요청하시면 돼요." },
  { q: "도메인과 소스는 누구 명의인가요?", a: "도메인은 고객님 명의로 등록하고, 완성된 소스도 요청하시면 전달해 드려요." },
  { q: "청첩장은 결혼식 후 언제까지 볼 수 있나요?", a: "예식일 기준 6개월 동안 유지되고, 원하시면 연장해 드려요." },
];

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
