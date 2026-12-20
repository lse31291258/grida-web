import type { Metadata } from "next";
import { WeddingMock } from "@/components/Mosaic";
import { CtaBand, MoreLink, PageHero, PriceCard, SecHead } from "@/components/Sections";
import { faqs, weddingPlans } from "@/lib/site";

export const metadata: Metadata = { title: "모바일 청첩장" };

const samples = [
  { tone: "cream", name: "봄날", names: "민준 ♥ 서연", date: "2027. 05. 15 SAT" },
  { tone: "red", name: "클래식", names: "지훈 ♥ 하은", date: "2027. 10. 09 SAT" },
  { tone: "blue", name: "바다", names: "도윤 ♥ 유나", date: "2027. 06. 26 SAT" },
] as const;

const features = [
  { title: "예식 정보와 지도", text: "날짜, 시간, 예식장 위치를 지도 앱으로 바로 열 수 있어요." },
  { title: "연락하기·계좌 안내", text: "신랑·신부, 양가 부모님 연락처와 마음 전할 곳을 한 번에." },
  { title: "사진 갤러리", text: "웨딩 사진을 넘겨 보는 갤러리. 확대해서 볼 수 있어요." },
  { title: "방명록과 참석 여부", text: "축하 메시지와 참석 인원을 미리 받아 식사 준비가 쉬워요." },
];

export default function WeddingPage() {
  return (
    <>
      <PageHero
        eyebrow="Mobile Invitation"
        lines={["카톡으로 보내는", "우리만의 청첩장"]}
        lead="사진 몇 장과 예식 정보만 보내주세요. 보통 3~5일 안에 완성된 청첩장 링크를 보내드려요."
      />

      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <SecHead eyebrow="Samples" title="디자인 샘플" />
          <div className="works">
            {samples.map((s) => (
              <article className="work" key={s.name}>
                <div className={`thumb cell solid ${s.tone}`}>
                  <WeddingMock names={s.names} date={s.date} />
                </div>
                <div className="info">
                  <span className="chip">샘플 디자인</span>
                  <h3>{s.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark-sec">
        <div className="wrap">
          <SecHead eyebrow="Features" title="청첩장에 들어가는 기능" />
          <ol className="steps" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {features.map((f) => (
              <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Pricing" title="가격" action={<MoreLink href="/estimate?service=wedding">견적 보내기</MoreLink>} />
          <div className="cards">
            {weddingPlans.map((p) => (
              <PriceCard key={p.id} name={p.name} price={p.price} summary={p.summary} features={p.features} featured={"featured" in p} />
            ))}
          </div>
          <p className="note">{faqs[5].a}</p>
        </div>
      </section>

      <CtaBand title={<>두 사람의 날을<br />예쁘게 그려드릴게요.</>} />
    </>
  );
}
