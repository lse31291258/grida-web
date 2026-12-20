import type { Metadata } from "next";
import { CtaBand, FaqSection, MoreLink, PageHero, PriceCard, SecHead } from "@/components/Sections";
import { subscriptionPlans } from "@/lib/site";

export const metadata: Metadata = { title: "구독 서비스" };

const included = [
  "문구·오탈자 수정",
  "사진·배너 교체",
  "공지·메뉴·가격 업데이트",
  "색상·글자 크기·여백 조정",
];
const excluded = [
  "새 페이지 제작",
  "예약·결제 같은 새 기능",
  "전체 디자인 변경",
];

const subFaqs = [
  { q: "다른 곳에서 만든 홈페이지도 구독할 수 있나요?", a: "코드로 만든 사이트라면 대부분 가능해요. 카톡으로 주소를 보내주시면 확인해 드려요." },
  { q: "수정 횟수는 어떻게 세나요?", a: "한 번에 모아서 보내주신 요청은 1회로 계산해요. 제작 측 실수는 횟수에서 빼요." },
  { q: "언제든 해지할 수 있나요?", a: "네. 다음 결제일 전에 말씀해 주시면 바로 해지돼요. 홈페이지는 그대로 유지돼요." },
  { q: "남은 수정 횟수는 다음 달로 넘어가나요?", a: "넘어가지 않아요. 대신 큰 수정은 미리 말씀해 주시면 일정에 맞춰 나눠서 진행해 드려요." },
];

export default function SubscriptionPage() {
  return (
    <>
      <PageHero
        eyebrow="Subscription"
        lines={["만든 뒤에도", "계속 그려요"]}
        lead="홈페이지는 만든 뒤가 더 중요해요. 바꿀 내용이 생기면 카톡으로 보내주세요. 매달 정해진 금액으로 고쳐 드려요."
      />

      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <SecHead eyebrow="Plans" title="요금제" action={<MoreLink href="/estimate?service=subscription">구독 신청하기</MoreLink>} />
          <div className="cards">
            {subscriptionPlans.map((p) => (
              <PriceCard key={p.id} name={p.name} price={p.price} suffix="/ 월" summary={p.summary} features={p.features} featured={"featured" in p} />
            ))}
          </div>
          <p className="note">부가세 별도. 최소 이용 기간 없이 월 단위로 결제해요.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecHead eyebrow="Scope" title="수정 범위" />
          <div className="cards" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            <div className="card yellow">
              <h3>구독에 포함</h3>
              <ul className="ticks">{included.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="card">
              <h3>별도 견적</h3>
              <ul className="ticks">{excluded.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={subFaqs} />
      <CtaBand title={<>수정할 게 생기면<br />카톡 하나면 돼요.</>} />
    </>
  );
}
