"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { KakaoIcon } from "@/components/Icons";
import {
  site, subscriptionPlans, webExtras, webPackages, weddingPlans, won,
} from "@/lib/site";

type Service = "website" | "wedding" | "subscription";

const services: { id: Service; name: string; desc: string }[] = [
  { id: "website", name: "홈페이지 제작", desc: "새 홈페이지가 필요해요" },
  { id: "wedding", name: "모바일 청첩장", desc: "청첩장을 만들고 싶어요" },
  { id: "subscription", name: "수정 구독", desc: "기존 사이트를 관리받고 싶어요" },
];

const timelines = ["여유 있어요 (1달 이상)", "보통 (2~4주)", "급해요 (2주 이내)"];

function Opt({
  name, checked, onChange, title, sub, type = "radio",
}: {
  name: string; checked: boolean; onChange: () => void; title: string; sub?: string; type?: "radio" | "checkbox";
}) {
  return (
    <label className="opt">
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span className="box">
        <b>{title}</b>
        {sub && <small>{sub}</small>}
      </span>
    </label>
  );
}

export default function Calculator() {
  const params = useSearchParams();
  const initial = params.get("service");
  const [service, setService] = useState<Service>(
    initial === "wedding" || initial === "subscription" ? initial : "website",
  );
  const [pkg, setPkg] = useState<string>("standard");
  const [extraPages, setExtraPages] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);
  const [wedding, setWedding] = useState<string>("premium");
  const [sub, setSub] = useState<string>("basic");
  const [timeline, setTimeline] = useState(timelines[1]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [memo, setMemo] = useState("");
  const [status, setStatus] = useState("");

  const { lines, total, consult } = useMemo(() => {
    const lines: { label: string; price: string }[] = [];
    let total = 0;
    let consult = false;
    if (service === "website") {
      const p = webPackages.find((x) => x.id === pkg)!;
      if (p.price === null) consult = true;
      else total += p.price;
      lines.push({ label: `홈페이지 ${p.name} (${p.pages})`, price: p.price === null ? "상담 후 결정" : won(p.price) });
      if (extraPages > 0) {
        const page = webExtras.find((x) => x.id === "page")!;
        total += page.price * extraPages;
        lines.push({ label: `페이지 추가 ${extraPages}개`, price: won(page.price * extraPages) });
      }
      for (const id of extras) {
        const x = webExtras.find((e) => e.id === id)!;
        total += x.price;
        lines.push({ label: x.name, price: won(x.price) });
      }
    } else if (service === "wedding") {
      const p = weddingPlans.find((x) => x.id === wedding)!;
      total += p.price;
      lines.push({ label: `모바일 청첩장 ${p.name}`, price: won(p.price) });
    } else {
      const p = subscriptionPlans.find((x) => x.id === sub)!;
      total += p.price;
      lines.push({ label: `수정 구독 ${p.name}`, price: `${won(p.price)} / 월` });
    }
    return { lines, total, consult };
  }, [service, pkg, extraPages, extras, wedding, sub]);

  const totalText =
    service === "subscription"
      ? `월 ${won(total)}`
      : consult
        ? total > 0 ? `상담 후 결정 (+옵션 ${won(total)})` : "상담 후 결정"
        : won(total);

  const message = [
    `[${site.brand} 견적 문의]`,
    `서비스: ${services.find((s) => s.id === service)!.name}`,
    ...lines.map((l) => `- ${l.label}: ${l.price}`),
    `예상 금액: ${totalText} (부가세 별도)`,
    service === "website" ? `희망 일정: ${timeline}` : null,
    name && `이름/상호: ${name}`,
    contact && `연락처: ${contact}`,
    memo && `요청 사항: ${memo}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  async function send() {
    // 복사를 먼저 하고(창이 바뀌면 복사가 막힐 수 있음) 바로 카톡 상담창을 엽니다.
    const ok = await copyText(message);
    const win = window.open(site.kakaoUrl, "_blank");
    if (win) win.opener = null;
    setStatus(
      ok
        ? "견적 내용이 복사됐어요. 열린 카카오톡 상담창에 붙여넣기 한 뒤 보내주세요."
        : "복사가 안 됐어요. 아래 내용을 직접 복사해 카톡으로 보내주세요.",
    );
    if (!win) setStatus((s) => s + " (새 창이 막혔다면 위쪽 카톡 상담 버튼을 눌러주세요.)");
  }

  const toggleExtra = (id: string) =>
    setExtras((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));

  return (
    <div className="est">
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend><span>01</span>어떤 서비스가 필요하세요?</legend>
          <div className="opts">
            {services.map((s) => (
              <Opt key={s.id} name="service" checked={service === s.id} onChange={() => setService(s.id)} title={s.name} sub={s.desc} />
            ))}
          </div>
        </fieldset>

        {service === "website" && (
          <>
            <fieldset>
              <legend><span>02</span>패키지를 골라주세요</legend>
              <div className="opts">
                {webPackages.map((p) => (
                  <Opt key={p.id} name="pkg" checked={pkg === p.id} onChange={() => setPkg(p.id)}
                    title={`${p.name} · ${p.price === null ? "상담" : won(p.price)}`} sub={p.pages} />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend><span>03</span>추가 옵션</legend>
              <div className="opts">
                <div className="opt">
                  <span className="box">
                    <b>페이지 추가</b>
                    <small>1페이지당 {won(webExtras[0].price)}</small>
                    <span className="stepper">
                      <button type="button" aria-label="페이지 추가 줄이기" onClick={() => setExtraPages((n) => Math.max(0, n - 1))}>−</button>
                      <output aria-live="polite">{extraPages}</output>
                      <button type="button" aria-label="페이지 추가 늘리기" onClick={() => setExtraPages((n) => Math.min(20, n + 1))}>+</button>
                    </span>
                  </span>
                </div>
                {webExtras.slice(1).map((x) => (
                  <Opt key={x.id} type="checkbox" name={x.id} checked={extras.includes(x.id)} onChange={() => toggleExtra(x.id)}
                    title={x.name} sub={`${won(x.price)} ${x.unit}`} />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend><span>04</span>희망 일정</legend>
              <div className="opts">
                {timelines.map((t) => (
                  <Opt key={t} name="timeline" checked={timeline === t} onChange={() => setTimeline(t)} title={t} />
                ))}
              </div>
            </fieldset>
          </>
        )}

        {service === "wedding" && (
          <fieldset>
            <legend><span>02</span>청첩장 구성을 골라주세요</legend>
            <div className="opts">
              {weddingPlans.map((p) => (
                <Opt key={p.id} name="wedding" checked={wedding === p.id} onChange={() => setWedding(p.id)} title={`${p.name} · ${won(p.price)}`} sub={p.summary} />
              ))}
            </div>
          </fieldset>
        )}

        {service === "subscription" && (
          <fieldset>
            <legend><span>02</span>요금제를 골라주세요</legend>
            <div className="opts">
              {subscriptionPlans.map((p) => (
                <Opt key={p.id} name="sub" checked={sub === p.id} onChange={() => setSub(p.id)} title={`${p.name} · 월 ${won(p.price)}`} sub={p.features[0]} />
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend><span>{service === "website" ? "05" : "03"}</span>연락처와 요청 사항</legend>
          <div className="field">
            <label htmlFor="est-name">이름 또는 상호</label>
            <input id="est-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="est-contact">연락처</label>
            <input id="est-contact" value={contact} onChange={(e) => setContact(e.target.value)} inputMode="tel" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="est-memo">
              {service === "wedding" ? "예식 날짜와 요청 사항" : service === "subscription" ? "현재 홈페이지 주소와 요청 사항" : "업종, 참고 사이트, 요청 사항"}
            </label>
            <textarea id="est-memo" value={memo} onChange={(e) => setMemo(e.target.value)} />
          </div>
        </fieldset>
      </form>

      <aside className="summary" aria-label="견적 요약">
        <h2>예상 견적</h2>
        <ul>
          {lines.map((l) => (
            <li key={l.label}><span>{l.label}</span><span>{l.price}</span></li>
          ))}
        </ul>
        <div className="total">
          <span>합계</span>
          <b>{totalText}</b>
        </div>
        <p className="hint">부가세 별도. 최종 금액은 상담 후 확정돼요.</p>
        <button type="button" className="kakao-btn" onClick={send}>
          <KakaoIcon /> 카톡으로 견적 보내기
        </button>
        <p className="copied" role="status">{status}</p>
        {status && (
          <pre style={{ whiteSpace: "pre-wrap", fontSize: 13, background: "rgba(255,255,255,.06)", padding: 12, borderRadius: 12, margin: 0, fontFamily: "inherit" }}>
            {message}
          </pre>
        )}
      </aside>
    </div>
  );
}
