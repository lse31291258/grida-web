import type { Metadata } from "next";
import {
  CtaBand, FaqSection, MoreLink, PageHero, PriceCard, ProcessSection, SecHead,
} from "@/components/Sections";
import { faqs, webExtras, webPackages, won } from "@/lib/site";

export const metadata: Metadata = { title: "홈페이지 제작" };

const prepare = [
  { title: "상담할 때", items: ["업종과 홈페이지 목적", "마음에 드는 참고 사이트", "원하는 오픈 날짜"] },
  { title: "제작할 때", items: ["로고 파일 (없으면 제작 가능)", "매장·제품 사진", "소개 문구, 연락처, 주소"] },
  { title: "공개할 때", items: ["원하는 도메인 주소", "카카오톡 채널·SNS 주소", "검색 노출용 업체 정보"] },
];

export default function WebsitePage() {
  return (
    <>
      <PageHero
        eyebrow="Website"
        lines={["홈페이지,", "기획부터", "같이 그려요"]}
        lead="템플릿을 고르는 대신, 업종과 목적에 맞춰 코드로 직접 만들어요. PC와 모바일 모두에서 빠르고 깔끔하게 보입니다."
      />

      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <SecHead eyebrow="Packages" title="패키지" action={<MoreLink href="/estimate">내 견적 계산하기</MoreLink>} />
          <div className="cards">
            {webPackages.map((p) => (
              <PriceCard key={p.id} name={p.name} price={p.price} summary={p.summary} features={p.features} featured={p.featured} meta={[p.pages, p.days]} />
            ))}
          </div>
          <p className="note">표시된 가격은 부가세 별도입니다. 도메인 비용(연 1.5~2만 원 정도)은 고객님 명의로 직접 결제해요.</p>

          <h3 style={{ margin: "56px 0 16px", fontSize: 24, letterSpacing: "-0.03em" }}>추가 옵션</h3>
          <div className="cards">
            {webExtras.map((x) => (
              <div className="card" key={x.id}>
                <h3 style={{ fontSize: 20 }}>{x.name}</h3>
                <p><b>{won(x.price)}</b> {x.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Checklist" title="준비하면 좋은 자료" sub="전부 없어도 시작할 수 있어요. 상담하면서 하나씩 같이 챙겨드려요." />
          <div className="cards">
            {prepare.map((p, i) => (
              <div className={`card ${["yellow", "blue", "red"][i]}`} key={p.title}>
                <h3>{p.title}</h3>
                <ul className="ticks">{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={faqs.slice(0, 5)} />
      <CtaBand />
    </>
  );
}
