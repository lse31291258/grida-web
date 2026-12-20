import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/Sections";
import Calculator from "./Calculator";

export const metadata: Metadata = { title: "견적 계산기" };

export default function EstimatePage() {
  return (
    <>
      <PageHero
        eyebrow="Estimate"
        lines={["견적 내고", "카톡으로 보내기"]}
        lead="필요한 항목을 고르면 예상 금액이 바로 계산돼요. 버튼을 누르면 견적 내용이 복사되고 카카오톡 상담창이 열려요."
      />
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Suspense fallback={<p>견적 계산기를 불러오는 중이에요…</p>}>
            <Calculator />
          </Suspense>
        </div>
      </section>
    </>
  );
}
