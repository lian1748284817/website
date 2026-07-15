import type { Locale } from './config';
import type {
  AboutMessages,
  CommonMessages,
  HomeMessages,
  CapabilitiesMessages,
  EquipmentMessages,
  QualityMessages,
  CasesMessages,
  ContactMessages,
} from './types';
import { about as enAbout } from './en/about';
import { common as enCommon } from './en/common';
import { about as jaAbout } from './ja/about';
import { common as jaCommon } from './ja/common';
import { about as zhAbout } from './zh/about';
import { common as zhCommon } from './zh/common';
import { home as zhHome } from './zh/home';
import { home as enHome } from './en/home';
import { home as jaHome } from './ja/home';
import { capabilities as zhCapabilities } from './zh/capabilities';
import { capabilities as enCapabilities } from './en/capabilities';
import { capabilities as jaCapabilities } from './ja/capabilities';
import { equipment as zhEquipment } from './zh/equipment';
import { equipment as enEquipment } from './en/equipment';
import { equipment as jaEquipment } from './ja/equipment';
import { quality as zhQuality } from './zh/quality';
import { quality as enQuality } from './en/quality';
import { quality as jaQuality } from './ja/quality';
import { cases as zhCases } from './zh/cases';
import { cases as enCases } from './en/cases';
import { cases as jaCases } from './ja/cases';
import { contact as zhContact } from './zh/contact';
import { contact as enContact } from './en/contact';
import { contact as jaContact } from './ja/contact';

export * from './config';
export type * from './types';

export const commonMessages = {
  zh: zhCommon,
  en: enCommon,
  ja: jaCommon,
} satisfies Record<Locale, CommonMessages>;

export const aboutMessages = {
  zh: zhAbout,
  en: enAbout,
  ja: jaAbout,
} satisfies Record<Locale, AboutMessages>;

export function getCommonMessages(locale: Locale): CommonMessages {
  return commonMessages[locale];
}

export function getAboutMessages(locale: Locale): AboutMessages {
  return aboutMessages[locale];
}

export const capabilitiesMessages = {
  zh: zhCapabilities,
  en: enCapabilities,
  ja: jaCapabilities,
} satisfies Record<Locale, CapabilitiesMessages>;

export function getCapabilitiesMessages(locale: Locale): CapabilitiesMessages {
  return capabilitiesMessages[locale];
}

export const equipmentMessages = {
  zh: zhEquipment,
  en: enEquipment,
  ja: jaEquipment,
} satisfies Record<Locale, EquipmentMessages>;

export function getEquipmentMessages(locale: Locale): EquipmentMessages {
  return equipmentMessages[locale];
}

export const qualityMessages = {
  zh: zhQuality,
  en: enQuality,
  ja: jaQuality,
} satisfies Record<Locale, QualityMessages>;

export function getQualityMessages(locale: Locale): QualityMessages {
  return qualityMessages[locale];
}

export const casesMessages = {
  zh: zhCases,
  en: enCases,
  ja: jaCases,
} satisfies Record<Locale, CasesMessages>;

export function getCasesMessages(locale: Locale): CasesMessages {
  return casesMessages[locale];
}

export const contactMessages = {
  zh: zhContact,
  en: enContact,
  ja: jaContact,
} satisfies Record<Locale, ContactMessages>;

export function getContactMessages(locale: Locale): ContactMessages {
  return contactMessages[locale];
}

export const homeMessages = {
  zh: zhHome,
  en: enHome,
  ja: jaHome,
} satisfies Record<Locale, HomeMessages>;

export function getHomeMessages(locale: Locale): HomeMessages {
  return homeMessages[locale];
}
