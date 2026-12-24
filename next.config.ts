import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 없어진 청첩장 페이지의 예전 주소로 들어오면 메인으로 보냅니다.
  async redirects() {
    return [{ source: "/wedding", destination: "/", permanent: false }];
  },
};

export default nextConfig;
