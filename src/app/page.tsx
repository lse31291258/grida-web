import Link from "next/link";
import Mosaic from "@/components/Mosaic";
import { ArrowIcon } from "@/components/Icons";
import { WorkCard } from "@/components/WorkCard";
import {
  CtaBand, FaqSection, MoreLink, PriceCard, ProcessSection, ReviewList, SecHead,
} from "@/components/Sections";
import { portfolio, webPackages } from "@/lib/site";

const services = [
  {
    href: "/website", tone: "red", no: "01", title: "홈페이지 제작",
    text: "가게, 회사, 개인 브랜드를 위한 반응형 홈페이지. 기획부터 도메인 연결까지 맡겨 주세요.",
  },
  {
    href: "/wedding", tone: "yellow", no: "02", title: "모바일 청첩장",
    text: "사진 갤러리, 지도, 계좌 안내, 참석 여부 받기까지. 카톡으로 바로 보내는 청첩장.",
  },
  {
    href: "/subscription", tone: "blue", no: "03", title: "수정 구독 서비스",
    text: "공지, 메뉴, 가격, 사진이 바뀔 때마다 카톡으로 요청하세요. 매달 정해진 금액으로 고쳐 드려요.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1 className="h1">
            <span className="ln"><span>당신의</span></span>
            <span className="ln"><span>브랜드를</span></span>
            <span className="ln"><span><em>그리다.</em></span></span>
          </h1>
          <p className="lead">
            홈페이지 제작부터 모바일 청첩장, 매달 수정 관리까지.
            기획안이 없어도 <b>카톡 한 번으로 시작</b>할 수 있어요.
          </p>
          <div className="acts">
            <Link href="/estimate" className="cta" aria-label="무료 견적 받기">
              <span className="pill">무료 견적 받기</span>
              <span className="circle"><ArrowIcon /></span>
            </Link>
            <MoreLink href="/portfolio">포트폴리오</MoreLink>
          </div>
        </div>
        <Mosaic />
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Services" title={<>필요한 만큼만,<br />세 가지 서비스</>} />
          <div className="cards">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className={`card ${s.tone}`}>
                <span className="big">{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="more">자세히 보기 <span className="circle"><ArrowIcon /></span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecHead
            eyebrow="Portfolio"
            title="작업물"
            sub="업종별로 어떤 화면이 나오는지 먼저 확인해 보세요."
            action={<MoreLink href="/portfolio">전체 보기</MoreLink>}
          />
          <div className="works">
            {portfolio.slice(0, 3).map((w) => <WorkCard key={w.id} item={w} />)}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="sec">
        <div className="wrap">
          <SecHead
            eyebrow="Pricing"
            title="홈페이지 제작 가격"
            sub="정확한 금액은 견적 계산기에서 항목을 골라 바로 확인할 수 있어요."
            action={<MoreLink href="/estimate">견적 계산하기</MoreLink>}
          />
          <div className="cards">
            {webPackages.map((p) => (
              <PriceCard key={p.id} name={p.name} price={p.price} summary={p.summary} features={p.features} featured={p.featured} meta={[p.pages, p.days]} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecHead eyebrow="Reviews" title="고객 후기" action={<MoreLink href="/reviews">후기 전체</MoreLink>} />
          <ReviewList limit={3} />
        </div>
      </section>

      <FaqSection />
      <CtaBand />
    </>
  );
}
