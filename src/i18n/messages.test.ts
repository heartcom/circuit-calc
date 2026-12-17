import { describe, expect, it } from 'vitest';
import { LANGS, LANG_NAMES, MESSAGES, matchLang, pickLang } from './messages';

describe('messages', () => {
  it('4개 언어(ko, en, ja, zh)를 모두 제공한다', () => {
    expect([...LANGS].sort()).toEqual(['en', 'ja', 'ko', 'zh']);
    for (const lang of LANGS) {
      expect(LANG_NAMES[lang]).toBeTruthy();
      const m = MESSAGES[lang];
      for (const value of Object.values(m)) {
        if (typeof value === 'string') expect(value.trim()).not.toBe('');
      }
      for (const value of Object.values(m.errors)) expect(value.trim()).not.toBe('');
      expect(m.e12Detail('20.00', '60.0')).toContain('20.00');
      expect(m.metaDescription.trim()).not.toBe('');
      expect(m.formulaLegend.every((s) => s.trim() !== '')).toBe(true);
      expect(m.usageSteps.length).toBe(MESSAGES.ko.usageSteps.length);
      expect(m.usageSteps.every((s) => s.trim() !== '')).toBe(true);
    }
  });
});

describe('matchLang', () => {
  it('지역 태그를 무시하고 기본 언어를 고른다', () => {
    expect(matchLang('ko-KR')).toBe('ko');
    expect(matchLang('zh-TW')).toBe('zh');
    expect(matchLang('ja')).toBe('ja');
    expect(matchLang('EN_us')).toBe('en');
  });

  it('지원하지 않는 언어는 null', () => {
    expect(matchLang('fr-FR')).toBeNull();
    expect(matchLang('')).toBeNull();
    expect(matchLang(null)).toBeNull();
  });
});

describe('pickLang', () => {
  it('저장된 선택을 우선한다', () => {
    expect(pickLang('ja', ['ko-KR'])).toBe('ja');
  });

  it('저장값이 없거나 잘못되면 브라우저 언어를 따른다', () => {
    expect(pickLang(null, ['fr-FR', 'zh-CN'])).toBe('zh');
    expect(pickLang('xx', ['ko-KR'])).toBe('ko');
  });

  it('맞는 언어가 없으면 영어', () => {
    expect(pickLang(null, ['fr-FR'])).toBe('en');
    expect(pickLang(null, [])).toBe('en');
  });
});
