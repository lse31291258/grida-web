import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { CtaBand } from "@/components/Sections";
import PortfolioGrid from "./PortfolioGrid";

export const metadata: Metadata = { title: "포트폴리오" };

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        lines={["업종별", "작업물"]}
        lead="홈페이지와 모바일 청첩장 작업물을 업종별로 모았어요. 비슷한 업종을 골라 어떤 화면이 나오는지 확인해 보세요."
      />
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <PortfolioGrid />
        </div>
      </section>
      <CtaBand title={<>마음에 드는 스타일이<br />있으셨나요?</>} />
    </>
  );
}
