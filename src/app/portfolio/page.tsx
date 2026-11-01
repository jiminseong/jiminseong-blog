import { Metadata } from "next";
import Link from "next/link";
import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaGlobe,
  FaAppStoreIos,
  FaGooglePlay,
} from "react-icons/fa";
import { SOCIAL_LINKS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "지민성 | Product Portfolio",
  description:
    "직접 기획하고 개발한 제품을 출시해 운영하는 프론트엔드 개발자 지민성. LOG(구 손쉬운 운동기록) App Store·Google Play 출시·운영 중.",
  openGraph: {
    title: "지민성 | Product Portfolio",
    description:
      "직접 기획하고 개발한 제품을 출시해 운영하는 프론트엔드 개발자 지민성. LOG(구 손쉬운 운동기록) App Store·Google Play 출시·운영 중.",
    images: ["/assets/blog/author/profile.png"],
  },
};

const APP_STORE_URL =
  "https://apps.apple.com/us/app/log-gym-workout-tracker-1rm/id6780981197?l=ko";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.jiminseong.workoutlog";

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function SectionTitle({
  caption,
  children,
}: {
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline gap-2">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{children}</h2>
      {caption && <span className="text-sm text-slate-500 dark:text-slate-400">{caption}</span>}
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-slate-300/50 dark:border-slate-700/60 bg-[var(--bg-elev)] p-5 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

function FieldLabel({ tone, children }: { tone: "rose" | "amber" | "emerald"; children: string }) {
  const toneClass = {
    rose: "text-rose-600 dark:text-rose-400",
    amber: "text-amber-600 dark:text-amber-400",
    emerald: "text-emerald-600 dark:text-emerald-400",
  }[tone];
  return <dt className={`text-xs font-semibold tracking-wide ${toneClass}`}>{children}</dt>;
}

function ContactLinks() {
  const linkClass =
    "inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors";
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      <ExternalLink href={SOCIAL_LINKS.github} className={linkClass}>
        <FaGithub aria-hidden /> GitHub
      </ExternalLink>
      <ExternalLink href={SOCIAL_LINKS.linkedin} className={linkClass}>
        <FaLinkedin aria-hidden /> LinkedIn
      </ExternalLink>
      <Link href="/" className={linkClass}>
        <FaGlobe aria-hidden /> Blog
      </Link>
      <a href="mailto:iamjms4237@gmail.com" className={linkClass}>
        <FaEnvelope aria-hidden /> iamjms4237@gmail.com
      </a>
    </div>
  );
}

/* 누적 최초 다운로드(iOS). day = 2026.06.16 출시일로부터의 경과일.
   06.16~07.05 는 ASC 일별 리포트 합, 07.05~08.02 는 ASC 90일 집계(585),
   08.02 이후는 ASC 주간 리포트 증분. 11.02 점은 9.12 누적(1,313)에 ASC 분석 리포트의
   9.16~11.02 첫 다운로드(1,061)를 더한 하한값 — 9.13~9.15 는 리포트에 없어 빠졌다. */
const DOWNLOAD_CURVE = [
  { day: 0, date: "6.16", total: 2 },
  { day: 6, date: "6.22", total: 113 },
  { day: 13, date: "6.29", total: 157 },
  { day: 19, date: "7.5", total: 191 },
  { day: 47, date: "8.2", total: 585 },
  { day: 54, date: "8.9", total: 651 },
  { day: 61, date: "8.16", total: 778 },
  { day: 68, date: "8.23", total: 893 },
  { day: 75, date: "8.30", total: 1051 },
  { day: 82, date: "9.6", total: 1229 },
  { day: 88, date: "9.12", total: 1313 },
  { day: 139, date: "11.2", total: 2374 },
];

/* ASC 앱 분석 + Amplitude (2026.11.02 기준). 활성·세트는 10.01~11.02 구간. */
const STORE_STATS = [
  { value: "2,370+", label: "누적 다운로드 · iOS" },
  { value: "940", label: "10월 운동 기록자" },
  { value: "8.8만", label: "10월 기록된 세트" },
  { value: "48%", label: "중국어 · 한국어 40%" },
];

function DownloadTrendChart() {
  const W = 640;
  const H = 170;
  const PAD = { top: 16, right: 42, bottom: 24, left: 40 };
  const MAX = 2400;
  const SPAN = DOWNLOAD_CURVE[DOWNLOAD_CURVE.length - 1].day;
  const n = DOWNLOAD_CURVE.length;
  const x = (day: number) => PAD.left + (day * (W - PAD.left - PAD.right)) / SPAN;
  const y = (v: number) => PAD.top + (1 - v / MAX) * (H - PAD.top - PAD.bottom);
  const line = DOWNLOAD_CURVE.map(
    (d, i) => `${i === 0 ? "M" : "L"}${x(d.day).toFixed(1)},${y(d.total).toFixed(1)}`,
  ).join(" ");
  const area = `${line} L${x(SPAN).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  const last = DOWNLOAD_CURVE[n - 1];
  const xTicks = [0, 47, 88, SPAN];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label="누적 다운로드 추이. 출시 후 140일 만에 2,370 이상으로 증가."
    >
      {[0, 600, 1200, 1800, 2400].map((v) => (
        <g key={v}>
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={y(v)}
            y2={y(v)}
            className="stroke-slate-300/50 dark:stroke-slate-700/60"
            strokeWidth="1"
          />
          <text
            x={PAD.left - 6}
            y={y(v) + 3.5}
            textAnchor="end"
            className="fill-slate-500 dark:fill-slate-400 text-[10px]"
          >
            {v}
          </text>
        </g>
      ))}
      <path d={area} className="fill-violet-500/15 dark:fill-violet-400/15" />
      <path
        d={line}
        fill="none"
        className="stroke-violet-600 dark:stroke-violet-400"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {DOWNLOAD_CURVE.map((d) => (
        <circle
          key={d.day}
          cx={x(d.day)}
          cy={y(d.total)}
          r="2"
          className="fill-violet-600 dark:fill-violet-400"
        />
      ))}
      <circle
        cx={x(last.day)}
        cy={y(last.total)}
        r="3.5"
        className="fill-violet-600 dark:fill-violet-400 stroke-[var(--bg-elev)]"
        strokeWidth="2"
      />
      <text
        x={x(last.day)}
        y={y(last.total) - 8}
        textAnchor="end"
        className="fill-slate-700 dark:fill-slate-200 text-[11px] font-semibold"
      >
        {last.total.toLocaleString()}+
      </text>
      {xTicks.map((day) => {
        const point = DOWNLOAD_CURVE.find((d) => d.day === day);
        if (!point) return null;
        return (
          <text
            key={day}
            x={x(day)}
            y={H - 6}
            textAnchor={day === 0 ? "start" : day === SPAN ? "end" : "middle"}
            className="fill-slate-500 dark:fill-slate-400 text-[10px]"
          >
            {point.date}
          </text>
        );
      })}
    </svg>
  );
}

type WorkCard = {
  title: string;
  problem: string;
  hypothesis: string;
  result: React.ReactNode;
};

const HUMANER_CARDS: WorkCard[] = [
  {
    title: "어드민 대시보드 구축",
    problem: "행사 현장 키오스크의 상태와 에러를 원격에서 알 수 없어 장애 대응이 늦었다.",
    hypothesis: "상태와 에러를 한곳에서 확인하면 장애를 더 빨리 발견하고 대응할 수 있다.",
    result: (
      <>
        문제 발견부터 제안·풀스택 구현까지 단독 수행(Sentry·Posthog).{" "}
        <b>10개+</b> 행사 무중단 운영 — G-Dragon 애프터파티, 삼성전자 SAIT, 뉴발란스, DDP,
        코엑스.
      </>
    ),
  },
  {
    title: "키오스크 외관 개선",
    problem: "현장에서 직접 수집한 NPS에서 키오스크 외관에 대한 불만을 확인했다.",
    hypothesis: "외관 재질을 바꾸면 완성도를 유지하면서 대여 단가를 낮출 수 있다.",
    result: (
      <>
        재질 개선 제안이 채택되어 키오스크 대여 비용 <b>75%</b> 감축, B2B 첫 월 매출{" "}
        <b>xxxx만원</b> 기여.
      </>
    ),
  },
  {
    title: "홈페이지·문의 채널 통합",
    problem: "문의가 여러 채널에 흩어져 있어 대응이 평균 3시간 걸렸다.",
    hypothesis: "홈페이지를 만들고 채널을 한 곳으로 모으면 대응 시간이 줄어든다.",
    result: (
      <>
        채널톡·Notion·Slack webhook 통합으로 문의 대응 <b>3시간→30분(-83%)</b>, 연{" "}
        <b>400만원</b> 인건비 절감.
      </>
    ),
  },
];

type Award = {
  title: string;
  detail: string;
  desc: string;
};

const AWARDS: Award[] = [
  {
    title: "GDG Busan Build with AI Hackathon 1위",
    detail: "86명 중 · 2026.04 · 개인",
    desc: "심사 기준에 맞춰 핵심 기능을 정하고, Claude Code Agent Teams로 기획부터 발표까지 전 과정을 단독 수행.",
  },
  {
    title: "경기 볼런톤 경기도지사상 1위",
    detail: "16팀 80명 중 · 팀장",
    desc: "문제정의·프로모션 설계·협찬 유치(minop, Jerrybag 등)·발표 3회 주도. 서비스 wooimi.com 운영.",
  },
  {
    title: "GDG Daejeon Build with AI Hackathon 3위",
    detail: "53명 중 · 2026.05 · 개인",
    desc: "'1인 가구' 주제 4시간 단독 참가. 가족 일상 공유 앱 '우일아'를 기획·개발, Design·Frontend·Backend·Presentation 역할의 Claude Code 에이전트를 병렬 운영.",
  },
  {
    title: "제천트래블리그 3위 · 제천시장상",
    detail: "100팀 중 · 2024.11 · 개인 · 8개월",
    desc: "지역 관광 도우미 앱을 기획·개발해 제천시장상 수상. OpenAI API 활용.",
  },
  {
    title: "2025 Daangn Builder's Camp 수료",
    detail: "당근 주관",
    desc: "동네 기반 서비스 LocalPing을 기획·개발.",
  },
  {
    title: "JUST DO IT 2024 최우수",
    detail: "78명 중 · 개인",
    desc: "부모님 고깃집의 전자메뉴판을 Flutter로 제작.",
  },
  {
    title: "무한태그 #21 1위",
    detail: "39명 중",
    desc: "SafeComment 크롬 익스텐션 개발, 크롬 웹스토어 출시.",
  },
  {
    title: "AI와 100인의 용사들 1위",
    detail: "25팀 중 · 2024.06",
    desc: "참여자 100명 투표 1위.",
  },
  {
    title: "반지하 활용방안 아이디어 시민 공모전 금상",
    detail: "서울주택도시공사 · 2023.12 · 개인",
    desc: "반지하 공간을 대학생과 청소년을 잇는 코딩 교육 공간으로 바꾸는 '다가치 코딩 교육센터'를 기획.",
  },
];

type Product = {
  name: string;
  tagline: string;
  rows: { label: string; content: React.ReactNode }[];
};

const PRODUCTS: Product[] = [
  {
    name: "LOG ABS",
    tagline: "복근 운동·식단 체크 앱 · 구독 모델 · 심사 제출",
    rows: [
      {
        label: "방식",
        content: (
          <>
            하루 <b>8~16분</b> 30일 프로그램, 무료 14일 뒤 멤버십. 불편한 부위(허리·목·어깨)를
            고르면 동작을 바꿔 준다. 코칭 음성을 TTS로 직접 제작.
          </>
        ),
      },
      {
        label: "배경",
        content:
          "측정(폰 센서) 앱 BURN으로 시작해 실기기에서 불편함을 확인하고 10/18에 방향을 바꿨다. 60일 카운트다운 숏폼 콘텐츠와 함께 운영.",
      },
    ],
  },
  {
    name: "LOG JUMP",
    tagline: "점프 측정 앱 · 경기스포츠산업 공모전 출품",
    rows: [
      {
        label: "기술",
        content:
          "Expo 하이브리드 — 화면은 WebView, 가속도 100Hz 센서·음성·CSV 공유만 네이티브로 구현.",
      },
    ],
  },
  {
    name: "공일",
    tagline: "대학생 공모전 정보 플랫폼 · 2026.09 종료",
    rows: [
      {
        label: "자동화",
        content: (
          <>
            주 <b>1회</b> Claude 에이전트가 공모전을 크롤링·검수해 PR로 제안하고, 사람이 확인 후
            반영. 공모전별 AI 심사 분석 콘텐츠 자동 생성.
          </>
        ),
      },
      {
        label: "종료 판단",
        content:
          "30일 방문 409, 재방문 3%, 인스타 유입 누적 4. 크롤·승인 루프가 매일 관심을 먹는 구조라 데이터를 백업하고 접었다.",
      },
    ],
  },
  {
    name: "도파민프리",
    tagline: "습관 끊기 라이브 타이머 앱 · 출시 후 잠시 쉼",
    rows: [
      {
        label: "자동화",
        content: (
          <>
            App Store Connect API 출시 파이프라인, <b>10개</b> 언어 스토어 메타데이터 자동화.
          </>
        ),
      },
      {
        label: "기술",
        content: "Expo · SQLite 로컬 퍼스트 · 익명 Amplitude(개인정보 미수집)",
      },
    ],
  },
  {
    name: "Easy Todo",
    tagline: "AIM 모노레포에서 분리한 두 번째 앱 · 직접 쓰며 운영",
    rows: [
      {
        label: "자동화",
        content: (
          <>
            vitest·Playwright·knip 품질 게이트. 언어별 홈 화면 앱 이름까지 <b>10개</b> 언어
            자동화.
          </>
        ),
      },
      {
        label: "기술",
        content: "Expo · Electron(macOS) · 웹 동시 대응",
      },
    ],
  },
  {
    name: "우정파괴봇",
    tagline: "카카오톡 그룹채팅 심리 게임 · 운영 중",
    rows: [
      {
        label: "기술",
        content: "Cloudflare Workers · D1 · 카카오 스킬 서버 · 빌드리스 정적 웹뷰",
      },
    ],
  },
];

export default function Portfolio() {
  return (
    <main>
      <Container>
        <Header />
        <div className="max-w-3xl mx-auto">
          {/* 1. 히어로 */}
          <section className="mt-4 mb-20">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight mb-5">
              지민성
            </h1>
            <p className="text-xl md:text-2xl leading-snug mb-3">
              직접 기획하고 개발한 제품을 출시해 운영하고 있습니다
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-2">
              2년간 <b>30개+</b> 공모전 도전, <b>25개</b> 수상 · 기획·개발·운영을 직접 수행
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mb-6">
              TypeScript · React · Next.js · React Native(Expo) · Supabase · Electron ·
              Cloudflare Workers
            </p>
            <ContactLinks />
          </section>

          {/* 2. 대표 프로덕트 */}
          <section className="mb-20">
            <SectionTitle caption="프로젝트 AIM에서 분리 · LOG Studio">LOG</SectionTitle>
            <p className="mb-2">
              헬스 운동일지 앱 &lsquo;LOG&rsquo;. App Store와 Google Play에 출시해 운영 중이며,
              기획·디자인·개발·운영을 혼자 담당한다.
            </p>
            <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
              현재 <b>2.2.1</b> · 양대 스토어 운영 중 · <b>92개</b> 운동 카탈로그 · <b>8개</b> 부위 ·
              <b>10개</b> 언어 지원
            </p>
            <div className="grid gap-4">
              <Card>
                <h3 className="font-semibold mb-3 text-[15px]">
                  AIM에서 운동 기록 앱으로
                </h3>
                <ol className="space-y-3 text-[15px] leading-relaxed">
                  <li>
                    <span className="font-bold text-violet-600 dark:text-violet-400 mr-2">1</span>
                    AIM은 운동·식단·투두를 한 앱에서 관리하도록 만든 앱이었다.
                  </li>
                  <li>
                    <span className="font-bold text-violet-600 dark:text-violet-400 mr-2">2</span>
                    직접 사용해보니 운동 기록과 투두를 한 앱에 묶을 이유가 약했고, 필요한
                    기능을 찾기도 어려웠다.
                  </li>
                  <li>
                    <span className="font-bold text-violet-600 dark:text-violet-400 mr-2">3</span>
                    기능별로 <b>2개</b> 앱으로 나눴다. 모노레포에서 공통 컴포넌트·로직·서버를
                    공유한다.
                  </li>
                  <li>
                    <span className="font-bold text-violet-600 dark:text-violet-400 mr-2">4</span>
                    먼저 &lsquo;손쉬운 운동기록&rsquo;이라는 이름으로 출시했고, 이후 &lsquo;LOG&rsquo;로
                    리브랜딩해 현재 실제 사용자가 이용하고 있다.
                  </li>
                </ol>
              </Card>
              <Card>
                <h3 className="font-semibold mb-1 text-[15px]">분리 출시 후 지표</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  App Store Connect 앱 분석 · Amplitude · 2026.06.16 출시 후 <b>140일</b>(2026.11.02 기준)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {STORE_STATS.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-xl font-bold leading-tight">{stat.value}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">누적 다운로드</p>
                <DownloadTrendChart />
                <p className="mt-3 text-sm leading-relaxed">
                  통합 앱 AIM의 누적 다운로드는 <b>4</b>였다. 그 결과를 보고 앱을 쪼개 새로
                  출시한 것이 지금의 LOG다. 유입은 App Store 검색이 전부였고, 마케팅 비용{" "}
                  <b>0원</b>으로 출시 <b>20일</b>에 <b>191</b>, <b>89일</b>에 <b>1,313</b>, 140일
                  현재 <b>2,370+</b>. 로케일별 키워드를 넓힌 뒤 앱을 연 사람의 <b>48%</b>가
                  중국어 사용자다. 10월 중순 관악구 지원사업으로 메타 광고(<b>10만 원</b>)를 처음
                  집행했고, 한국어 사용자가 <b>40%</b>까지 늘었다. 광고로 온 사람을 가를 설치 경로
                  기록이 없어 효과는 한국 다운로드 증가와 신규 D+7로 추정한다.
                </p>
              </Card>
              <Card>
                <h3 className="font-semibold mb-3 text-[15px]">만든 방식</h3>
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li>
                    로그인·서버 없는 로컬 퍼스트. Expo(React Native)·TypeScript·SQLite. 어두운
                    헬스장에서 한 손으로 <b>3탭</b> 안에 기록하는 UX 제약을 지킨다.
                  </li>
                  <li>
                    iOS Live Activity·다이나믹 아일랜드 휴식 타이머를 Swift 네이티브 모듈로 직접
                    구현.
                  </li>
                  <li>
                    App Store Connect API로 출시 자동화 — 버전 생성, 다국어 메타데이터·스크린샷
                    업로드, 심사 제출까지 스크립트 한 줄로 처리.
                  </li>
                  <li>
                    Amplitude로 익명 이벤트 <b>68종</b>을 수집하되 중량·횟수 같은 기록 값은
                    전송하지 않는다. 운동 <b>5일</b>을 채운 사용자에게 PMF 설문을 띄워 유료화
                    가능성을 먼저 재고, <b>144명</b>의 응답 중 <b>61%</b>가 &ldquo;없어지면 많이
                    아쉽다&rdquo;를 골랐다.
                  </li>
                  <li>
                    홈 화면 위젯을 첫 유료 상품으로 열어(<b>3,000원</b> → 11월부터 <b>5,000원</b>)
                    10월 한 달 구매 약 <b>8건</b>. 구매 퍼널을 계측해 마감 효과가 없다는 것을
                    확인했고, 이 상품만으로 월 매출 목표에 닿지 못한다고 판단해 리텐션을 먼저
                    올리는 쪽으로 방향을 바꿨다. 마지막 운동 뒤 2·4·6·9·13일에 가는 서버 없는 로컬
                    리텐션 알림(2.0.0)이 그 첫 단계다.
                  </li>
                </ul>
              </Card>
            </div>
            <div className="flex flex-wrap gap-4 mt-5 text-sm">
              <ExternalLink
                href={APP_STORE_URL}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-violet-600 text-white hover:bg-violet-500 dark:bg-violet-400 dark:text-slate-900 dark:hover:bg-violet-300 transition-colors"
              >
                <FaAppStoreIos aria-hidden /> App Store에서 보기
              </ExternalLink>
              <ExternalLink
                href={PLAY_STORE_URL}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-violet-600 text-white hover:bg-violet-500 dark:bg-violet-400 dark:text-slate-900 dark:hover:bg-violet-300 transition-colors"
              >
                <FaGooglePlay aria-hidden /> Google Play에서 보기
              </ExternalLink>
              <ExternalLink
                href="https://workout-log-phi-weld.vercel.app"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300/60 text-slate-600 hover:border-slate-400/70 dark:border-slate-700/70 dark:text-slate-300 dark:hover:border-slate-500 transition-colors"
              >
                <FaGlobe aria-hidden /> 웹으로 보기
              </ExternalLink>
            </div>
          </section>

          {/* 3. 실무 경험 */}
          <section className="mb-20">
            <SectionTitle caption="프론트엔드 개발 인턴 · 2025.08~2026.01">휴머너</SectionTitle>
            <p className="mb-6 text-slate-600 dark:text-slate-400">
              AI 포토부스 키오스크 스타트업.
            </p>
            <div className="grid gap-4">
              {HUMANER_CARDS.map((card) => (
                <Card key={card.title}>
                  <h3 className="font-semibold mb-3">{card.title}</h3>
                  <dl className="grid gap-3 md:grid-cols-3 text-sm leading-relaxed">
                    <div>
                      <FieldLabel tone="rose">문제</FieldLabel>
                      <dd className="mt-0.5">{card.problem}</dd>
                    </div>
                    <div>
                      <FieldLabel tone="amber">가설</FieldLabel>
                      <dd className="mt-0.5">{card.hypothesis}</dd>
                    </div>
                    <div>
                      <FieldLabel tone="emerald">성과</FieldLabel>
                      <dd className="mt-0.5">{card.result}</dd>
                    </div>
                  </dl>
                </Card>
              ))}
            </div>
          </section>

          {/* 4. 수상 하이라이트 */}
          <section className="mb-20">
            <SectionTitle caption="30+ 도전 · 25 수상">수상 이력</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              {AWARDS.map((award) => (
                <Card key={award.title}>
                  <h3 className="font-semibold leading-snug">{award.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-2">
                    {award.detail}
                  </p>
                  <p className="text-sm leading-relaxed">{award.desc}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* 5. 프로덕트 & 활동 */}
          <section className="mb-20">
            <SectionTitle>그 외 만들고 운영하는 것들</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              {PRODUCTS.map((product) => (
                <Card key={product.name}>
                  <h3 className="font-semibold leading-snug">{product.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-3">
                    {product.tagline}
                  </p>
                  <dl className="space-y-2.5 text-sm leading-relaxed">
                    {product.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                          {row.label}
                        </dt>
                        <dd>{row.content}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              ))}
            </div>
          </section>

          {/* 6. 푸터 */}
          <footer className="border-t border-slate-300/50 dark:border-slate-700/60 pt-8">
            <ContactLinks />
          </footer>
        </div>
      </Container>
    </main>
  );
}
