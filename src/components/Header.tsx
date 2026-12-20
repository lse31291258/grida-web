"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { ArrowIcon, KakaoIcon, PhoneIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <header className="hdr" ref={ref} data-open={open}>
      <div className="util">
        <a href={`tel:${site.phone}`}>
          <PhoneIcon /> 상담 전화 {site.phone}
        </a>
        <span className="vr" aria-hidden="true" />
        <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer">
          카카오톡 상담 · {site.hours}
        </a>
        <span className="spacer" />
        <nav className="ulinks" aria-label="바로가기">
          <Link href="/estimate">견적 계산기</Link>
          <Link href="/#process">진행 절차</Link>
          <Link href="/#faq">자주 묻는 질문</Link>
        </nav>
      </div>

      <div className="mainrow">
        <Link href="/" className="logo" aria-label={`${site.brand} 홈`}>
          <b>{site.brandEn}</b>
          <small>{site.tagline}</small>
        </Link>

        <nav className="mnav" aria-label="주요 메뉴">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <Link href="/estimate" className="cta" aria-label="무료 견적 받기">
          <span className="pill">무료 견적</span>
          <span className="circle"><ArrowIcon /></span>
        </Link>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          <span className="burger" aria-hidden="true"><i /><i /><i /></span>
          <span className="sr-only">메뉴 {open ? "닫기" : "열기"}</span>
        </button>
      </div>

      <div className="panel" id="site-menu" ref={panelRef} inert={!open}>
        <nav aria-label="전체 메뉴">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/estimate" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            견적 계산기
          </Link>
        </nav>
        <div className="pinfo">
          <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
            <KakaoIcon /> 카카오톡 상담 · {site.hours}
          </a>
          <a href={`tel:${site.phone}`} tabIndex={open ? 0 : -1}>전화 {site.phone}</a>
        </div>
      </div>
    </header>
  );
}
