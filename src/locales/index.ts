import { en } from './en';
import { zhCN } from './zh';
import { ja } from './ja';
import { ko } from './ko';
import { id } from './id';
import type { LanguageCode, TranslationSchema } from './types';

export const LOCALES: Record<LanguageCode, TranslationSchema> = {
  en,
  'zh-CN': zhCN,
  ja,
  ko,
  id,
};

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; shortLabel: string }[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'zh-CN', label: '简体中文', shortLabel: '中文' },
  { code: 'ja', label: '日本語', shortLabel: '日本語' },
  { code: 'ko', label: '한국어', shortLabel: '한국어' },
  { code: 'id', label: 'Bahasa Indonesia', shortLabel: 'ID' },
];
