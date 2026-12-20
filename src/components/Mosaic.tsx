import type { ReactNode } from "react";

type Tone = "red" | "yellow" | "blue" | "cream" | "dark";

type CellDef =
  | { type: "solid"; tone: Tone; label?: string; small?: string; num?: string }
  | { type: "site"; tone: Tone; accent: string; layout?: "a" | "b" }
  | { type: "wedding"; tone: Tone; names: string; date: string };

/** 사이트 화면 모양 미니 목업 (실제 작업물 사진이 생기면 이미지로 교체) */
export function SiteMock({ accent, layout = "a" }: { accent: string; layout?: "a" | "b" }) {
  return (
    <div className="mock" aria-hidden="true">
      <div className="bar"><i /><i /><i /></div>
      <div className="scr">
        {layout === "a" ? (
          <>
            <div className="blk" style={{ height: "42%", ["--c" as string]: accent }} />
            <div className="ln1" />
            <div className="ln2" />
            <div className="row"><div className="blk" /><div className="blk" /><div className="blk" /></div>
          </>
        ) : (
          <>
            <div className="ln1" style={{ width: "40%" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, flex: 1 }}>
              <div className="blk" style={{ ["--c" as string]: accent }} />
              <div style={{ display: "grid", gap: 6 }}>
                <div className="ln1" />
                <div className="ln2" />
                <div className="ln2" style={{ width: "80%" }} />
                <div className="blk" style={{ height: 20, width: "60%", ["--c" as string]: "#0f0f0e" }} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function WeddingMock({ names, date }: { names: string; date: string }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="date">WEDDING INVITATION</div>
      <div className="pic" />
      <div className="names">{names}</div>
      <div className="date">{date}</div>
      <div className="ln2" />
      <div className="ln2" style={{ width: "50%" }} />
    </div>
  );
}

function Cell({ def }: { def: CellDef }) {
  let inner: ReactNode = null;
  if (def.type === "solid") {
    inner = (
      <>
        {def.num && <span className="num">{def.num}</span>}
        {def.label && (
          <span className="tag">
            {def.small && <small>{def.small}</small>}
            {def.label}
          </span>
        )}
      </>
    );
  } else if (def.type === "site") {
    inner = <SiteMock accent={def.accent} layout={def.layout} />;
  } else {
    inner = <WeddingMock names={def.names} date={def.date} />;
  }
  return <div className={`cell solid ${def.tone}`}>{inner}</div>;
}

const columns: { cls: string; cells: CellDef[] }[] = [
  {
    cls: "c1",
    cells: [
      { type: "solid", tone: "red", small: "SERVICE 01", label: "홈페이지 제작" },
      { type: "site", tone: "cream", accent: "#fcdd71" },
      { type: "wedding", tone: "blue", names: "민준 ♥ 서연", date: "2027. 05. 15 SAT" },
      { type: "solid", tone: "dark", num: "05", label: "단계로 끝나는 제작" },
      { type: "site", tone: "yellow", accent: "#9fd5f7", layout: "b" },
    ],
  },
  {
    cls: "c2",
    cells: [
      { type: "solid", tone: "yellow", small: "SERVICE 02", label: "모바일 청첩장" },
      { type: "site", tone: "dark", accent: "#ef5d44", layout: "b" },
      { type: "solid", tone: "cream", small: "FREE", label: "첫 화면 시안 무료" },
      { type: "wedding", tone: "red", names: "지훈 ♥ 하은", date: "2027. 10. 09 SAT" },
      { type: "site", tone: "blue", accent: "#0f0f0e" },
    ],
  },
  {
    cls: "c3",
    cells: [
      { type: "site", tone: "red", accent: "#f9f6f1", layout: "b" },
      { type: "solid", tone: "blue", small: "SERVICE 03", label: "매달 수정 구독" },
      { type: "site", tone: "cream", accent: "#ef5d44" },
      { type: "solid", tone: "yellow", small: "KAKAO", label: "카톡으로 바로 견적" },
      { type: "wedding", tone: "dark", names: "도윤 ♥ 유나", date: "2027. 03. 20 SAT" },
    ],
  },
];

/** 오른쪽에서 끝없이 흐르는 타일 모자이크. 각 열의 타일을 두 번 그려서 -50% 이동으로 이음매 없이 반복합니다. */
export default function Mosaic() {
  return (
    <div className="grid" aria-hidden="true">
      {columns.map((col) => (
        <div key={col.cls} className={`col ${col.cls}`}>
          {[...col.cells, ...col.cells].map((def, i) => (
            <Cell key={i} def={def} />
          ))}
        </div>
      ))}
    </div>
  );
}
