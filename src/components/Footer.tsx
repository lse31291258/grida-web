import Link from "next/link";
import { nav, site } from "@/lib/site";
import { KakaoIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div>
          <h4>{site.brand} ({site.brandEn})</h4>
          <p style={{ margin: 0 }}>{site.description}</p>
        </div>
        <div>
          <h4>메뉴</h4>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link href="/estimate">견적 계산기</Link></li>
          </ul>
        </div>
        <div>
          <h4>문의</h4>
          <ul>
            <li>운영 시간 {site.hours}</li>
            <li><a href={`tel:${site.phone}`}>전화 {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>이메일 {site.email}</a></li>
            <li><a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer">카카오톡 채널 상담</a></li>
          </ul>
        </div>
        <p className="copy">
          대표 {site.business.owner} · 사업자등록번호 {site.business.regNo}
          <br />© {site.brandEn}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export function KakaoFloat() {
  return (
    <a className="kakao-float" href={site.kakaoUrl} target="_blank" rel="noopener noreferrer" aria-label="카카오톡으로 상담하기">
      <KakaoIcon />
      <span>카톡 상담</span>
    </a>
  );
}
