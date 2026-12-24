import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { CtaBand } from "@/components/Sections";
import { WorkCard } from "@/components/WorkCard";
import { portfolio } from "@/lib/site";

export const metadata: Metadata = { title: "포트폴리오" };

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        lines={["업종별", "작업물"]}
        lead="홈페이지 작업물을 업종별로 모았어요. 비슷한 업종을 골라 어떤 화면이 나오는지 확인해 보세요."
      />
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="works">
            {portfolio.map((w) => <WorkCard key={w.id} item={w} />)}
          </div>
        </div>
      </section>
      <CtaBand title={<>마음에 드는 스타일이<br />있으셨나요?</>} />
    </>
  );
}
