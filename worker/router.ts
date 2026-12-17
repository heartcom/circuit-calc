/**
 * 요청 URL 을 보고 리다이렉트할지, 어떤 정적 자산 경로를 내줄지 정한다.
 * Cloudflare 런타임에 의존하지 않는 순수 함수라서 Vitest 로 테스트한다.
 *
 * - elecal.mrson.space/*  → 301 https://mrson.space/elecal/*  (옛 주소, 검색 순위 이전)
 *   단, Google Search Console 소유권 확인 파일은 옛 주소에서도 그대로 내준다.
 * - mrson.space/          → 302 /elecal/  (메인 서비스 목록 페이지가 생기기 전까지 임시)
 * - 그 밖                  → 정적 자산 (dist/elecal/… 가 /elecal/… 로 서빙됨)
 */

export const SITE_ORIGIN = 'https://mrson.space';
export const BASE_PATH = '/elecal/';
export const LEGACY_HOST = 'elecal.mrson.space';
export const APEX_HOST = 'mrson.space';

const GOOGLE_VERIFY = /^\/google[0-9a-f]+\.html$/;

export type Route =
  | { kind: 'redirect'; location: string; status: 301 | 302 }
  | { kind: 'asset'; path: string };

export function route(url: URL): Route {
  const host = url.hostname.toLowerCase();
  const path = url.pathname;

  if (host === LEGACY_HOST) {
    if (GOOGLE_VERIFY.test(path)) {
      // 정적 자산 서버는 /x.html 요청을 /x 로 307 리다이렉트한다 (html_handling 기본값).
      // 소유권 확인은 원래 URL 에서 200 이어야 하므로 내부적으로 확장자 없는 경로를 요청한다.
      return { kind: 'asset', path: BASE_PATH.slice(0, -1) + path.replace(/\.html$/, '') };
    }
    const rest = path === '/' ? '' : path.replace(/^\//, '');
    return { kind: 'redirect', location: `${SITE_ORIGIN}${BASE_PATH}${rest}${url.search}`, status: 301 };
  }

  if (host === APEX_HOST && path === '/') {
    return { kind: 'redirect', location: `${SITE_ORIGIN}${BASE_PATH}${url.search}`, status: 302 };
  }

  return { kind: 'asset', path };
}
