"use client";

import { useState } from "react";
import { WorkCard } from "@/components/WorkCard";
import { portfolio } from "@/lib/site";

const filters = [
  { id: "all", label: "전체" },
  { id: "website", label: "홈페이지" },
  { id: "wedding", label: "모바일 청첩장" },
] as const;

export default function PortfolioGrid() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("all");
  const list = f === "all" ? portfolio : portfolio.filter((p) => p.kind === f);
  return (
    <>
      <div className="filters" role="group" aria-label="작업물 종류">
        {filters.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="works">
        {list.map((w) => <WorkCard key={w.id} item={w} />)}
      </div>
    </>
  );
}
