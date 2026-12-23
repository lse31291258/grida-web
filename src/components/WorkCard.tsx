import Image from "next/image";
import type { PortfolioItem } from "@/lib/site";
import { SiteMock, WeddingMock } from "./Mosaic";

const accents: Record<PortfolioItem["tone"], string> = {
  red: "#f9f6f1",
  yellow: "#ef5d44",
  blue: "#fcdd71",
  cream: "#9fd5f7",
  dark: "#ef5d44",
};

export function WorkCard({ item }: { item: PortfolioItem }) {
  const body = (
    <>
      <div className={`thumb cell ${item.image ? "photo" : "solid"} ${item.tone}`}>
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.title} 홈페이지 첫 화면`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 400px"
            style={{ objectFit: "cover", objectPosition: item.imagePosition ?? "top" }}
          />
        ) : item.kind === "wedding" ? (
          <WeddingMock names="신랑 ♥ 신부" date="2027. 05. 15 SAT" />
        ) : (
          <SiteMock accent={accents[item.tone]} layout={item.id.length % 2 ? "a" : "b"} />
        )}
      </div>
      <div className="info">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span className="chip">{item.kind === "wedding" ? "모바일 청첩장" : "홈페이지"}</span>
          <span className="chip">{item.industry}</span>
          {item.sample && <span className="chip">샘플 시안</span>}
        </div>
        <h3>{item.title}{item.url && <span aria-hidden="true"> ↗</span>}</h3>
        <p>{item.summary}</p>
      </div>
    </>
  );
  return item.url ? (
    <a className="work" href={item.url} target="_blank" rel="noopener noreferrer">{body}</a>
  ) : (
    <article className="work">{body}</article>
  );
}
