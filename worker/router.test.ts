import { describe, expect, it } from 'vitest';
import { route } from './router';

const r = (u: string) => route(new URL(u));

describe('route: 옛 주소 elecal.mrson.space', () => {
  it('루트는 mrson.space/elecal/ 로 301', () => {
    expect(r('https://elecal.mrson.space/')).toEqual({
      kind: 'redirect',
      location: 'https://mrson.space/elecal/',
      status: 301,
    });
  });

  it('경로와 쿼리를 유지한다', () => {
    expect(r('https://elecal.mrson.space/assets/a.js?v=1')).toEqual({
      kind: 'redirect',
      location: 'https://mrson.space/elecal/assets/a.js?v=1',
      status: 301,
    });
  });

  it('호스트 대소문자를 무시한다', () => {
    expect(r('https://ELECAL.mrson.space/').kind).toBe('redirect');
  });

  it('Google 소유권 확인 파일은 리다이렉트하지 않고 /elecal/ 아래 파일을 내준다', () => {
    expect(r('https://elecal.mrson.space/googlef823205a9c218f3c.html')).toEqual({
      kind: 'asset',
      path: '/elecal/googlef823205a9c218f3c',
    });
  });
});

describe('route: mrson.space', () => {
  it('루트는 메인 페이지가 생기기 전까지 /elecal/ 로 302', () => {
    expect(r('https://mrson.space/')).toEqual({
      kind: 'redirect',
      location: 'https://mrson.space/elecal/',
      status: 302,
    });
  });

  it('/elecal/ 아래는 정적 자산으로 그대로', () => {
    expect(r('https://mrson.space/elecal/')).toEqual({ kind: 'asset', path: '/elecal/' });
    expect(r('https://mrson.space/elecal/assets/x.css')).toEqual({
      kind: 'asset',
      path: '/elecal/assets/x.css',
    });
  });
});

describe('route: 그 밖의 호스트 (workers.dev 미리보기 등)', () => {
  it('정적 자산으로 그대로', () => {
    expect(r('https://circuit-calc.example.workers.dev/elecal/')).toEqual({
      kind: 'asset',
      path: '/elecal/',
    });
  });
});
