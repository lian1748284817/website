export const locales = ['zh', 'en', 'ja'] as const;

export type Locale = (typeof locales)[number];

export const routeKeys = [
  'home',
  'about',
  'capabilities',
  'equipment',
  'cases',
  'quality',
  'contact',
] as const;

export type RouteKey = (typeof routeKeys)[number];
export type SubpageRouteKey = Exclude<RouteKey, 'home'>;

interface LocaleDefinition {
  label: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
}

export const localeConfig = {
  zh: {
    label: '中文',
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    ogLocale: 'zh_CN',
  },
  en: {
    label: 'EN',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
  },
  ja: {
    label: '日本語',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
  },
} satisfies Record<Locale, LocaleDefinition>;

export const localeLabels: Record<Locale, string> = {
  zh: localeConfig.zh.label,
  en: localeConfig.en.label,
  ja: localeConfig.ja.label,
};

export const routeSegments: Record<Locale, Record<RouteKey, string>> = {
  zh: {
    home: '',
    about: 'about',
    capabilities: 'capabilities',
    equipment: 'equipment',
    cases: 'cases',
    quality: 'quality',
    contact: 'contact',
  },
  en: {
    home: '',
    about: 'about',
    capabilities: 'capabilities',
    equipment: 'equipment',
    cases: 'cases',
    quality: 'quality',
    contact: 'contact',
  },
  ja: {
    home: '',
    about: 'about',
    capabilities: 'capabilities',
    equipment: 'equipment',
    cases: 'cases',
    quality: 'quality',
    contact: 'contact',
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocaleFromPath(pathname: string): Locale {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return isLocale(firstSegment) ? firstSegment : 'zh';
}

export function getRouteKeyFromPath(pathname: string): RouteKey {
  const segments = pathname.split('/').filter(Boolean);
  const locale = isLocale(segments[0]) ? segments[0] : 'zh';
  const segment = isLocale(segments[0]) ? segments[1] || '' : segments[0] || '';

  const match = Object.entries(routeSegments[locale]).find(
    ([, routeSegment]) => routeSegment === segment
  );

  return (match?.[0] as RouteKey | undefined) || 'home';
}

export function pathFor(locale: Locale, route: RouteKey): string {
  const segment = routeSegments[locale][route];
  return `/${locale}${segment ? `/${segment}` : ''}/`;
}
