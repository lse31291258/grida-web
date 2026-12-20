import Link from "next/link";
import type { ReactNode } from "react";
import { faqs, process, reviews, site, won } from "@/lib/site";
import { ArrowIcon, KakaoIcon } from "./Icons";

export function PageHero({ eyebrow, lines, lead }: { eyebrow: string; lines: ReactNode[]; lead: ReactNode }) {
  return (
    <section className="phero">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="h1" style={{ marginTop: 14 }}>
          {lines.map((l, i) => (
            <span className="ln" key={i}><span>{l}</span></span>
          ))}
        </h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, sub, action }: { eyebrow: string; title: ReactNode; sub?: ReactNode; action?: ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="h2">{title}</h2>
        {sub && <p className="sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="textlink">
      {children}
      <span className="circle"><ArrowIcon /></span>
    </Link>
  );
}

export function PriceCard({
  name, price, summary, features, featured, meta, suffix = "",
}: {
  name: string; price: number | null; summary: string; features: readonly string[];
  featured?: boolean; meta?: string[]; suffix?: string;
}) {
  return (
    <div className={`card price-card ${featured ? "dark" : ""}`}>
      {featured && <span className="badge">추천</span>}
      <h3>{name}</h3>
      <div className="price">
        {price === null ? "상담 후 결정" : <>{won(price)}{suffix && <small> {suffix}</small>}</>}
      </div>
      <p>{summary}</p>
      {meta && (
        <div className="meta">
          {meta.map((m) => <span className="chip" key={m}>{m}</span>)}
        </div>
      )}
      <ul className="ticks">
        {features.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </div>
  );
}

export function ProcessSection() {
  return (
    <section className="sec dark-sec" id="process">
      <div className="wrap">
        <SecHead
          eyebrow="Process"
          title={<>카톡 한 번으로 시작해서<br />다섯 단계면 공개까지</>}
          sub="기획안이 없어도 괜찮아요. 계약 전에 첫 화면 시안을 무료로 먼저 보여드려요."
        />
        <ol className="steps">
          {process.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FaqSection({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="sec" id="faq">
      <div className="wrap" style={{ maxWidth: 880 }}>
        <SecHead eyebrow="FAQ" title="자주 묻는 질문" />
        <div className="faq">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewList({ limit }: { limit?: number }) {
  const list = limit ? reviews.slice(0, limit) : reviews;
  if (list.length === 0) {
    return (
      <div className="empty">
        <h3>첫 후기를 기다리고 있어요</h3>
        <p>작업을 마친 고객님께 받은 실제 후기만 이곳에 올라와요. 첫 고객이 되어 주세요.</p>
        <MoreLink href="/estimate">무료 견적 받기</MoreLink>
      </div>
    );
  }
  return (
    <div className="cards">
      {list.map((r) => (
        <article className="card" key={r.name + r.date}>
          <div className="stars" aria-label={`별점 ${r.rating}점`}>{"★".repeat(r.rating)}</div>
          <p>{r.text}</p>
          <div className="meta" style={{ marginTop: "auto", display: "flex", gap: 8, alignItems: "center" }}>
            <b>{r.name}</b>
            <span className="chip">{r.service}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CtaBand({ title = <>생각만 있으면 돼요.<br />나머지는 그려드릴게요.</> }: { title?: ReactNode }) {
  return (
    <section className="band">
      <h2 className="h2" style={{ position: "relative", zIndex: 1 }}>{title}</h2>
      <div className="acts" style={{ marginTop: 0, position: "relative", zIndex: 1, animation: "none" }}>
        <Link href="/estimate" className="cta" aria-label="무료 견적 받기">
          <span className="pill">무료 견적 받기</span>
          <span className="circle"><ArrowIcon /></span>
        </Link>
        <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer" className="textlink">
          카톡으로 물어보기
          <span className="circle" style={{ background: "#fee500", color: "#191600" }}><KakaoIcon /></span>
        </a>
      </div>
    </section>
  );
}
