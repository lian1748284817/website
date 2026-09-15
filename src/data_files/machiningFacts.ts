export const machiningFacts = {
  brand: 'LIFAN',
  companyNames: {
    zh: '东莞市力凡机电科技有限公司',
    en: 'Dongguan Lifan Electromechanical Technology Co., Ltd.',
    ja: '東莞力凡機電科技有限公司',
  },
  company: {
    foundedYear: '2017',
    workshopAreaSquareMeters: '1000',
    employeeCount: '28',
    teamExperienceYears: '20+',
    location: {
      zh: '广东省东莞市道滘镇',
      en: 'Daojiao Town, Dongguan, Guangdong, China',
      ja: '中国広東省東莞市道滘鎮',
    },
  },
  contact: {
    email: 'yizijisu@163.com',
    phoneDisplay: '+86 135 8096 3079',
    phoneHref: 'tel:+8613580963079',
    contactNames: {
      zh: '晏秋龙 / 项目工程师',
      en: 'Yan Qiulong / Project Engineer',
      ja: '晏 秋龍 / プロジェクトエンジニア',
    },
    wechatId: 'wxid_51p1bnqx59zt22',
    businessHours: {
      zh: '周一至周六 9:00–18:00',
      en: 'Monday–Saturday, 9:00–18:00 (China Standard Time)',
      ja: '月曜日～土曜日 9:00～18:00（中国標準時）',
    },
  },
  capabilities: {
    millingReferenceMillimeters: '800×500',
    stableToleranceMillimeters: '0.01',
    cncRoughnessRa: '1.6',
    grindingRoughnessRaRange: '0.2–0.8',
    minimumOrderQuantity: '1',
    normalLeadTimeDays: '7–15',
    drawingFormats: ['PDF', 'DWG', 'DXF', 'STEP'],
  },
  equipment: {
    cnc850Count: '5',
    drillTap650Count: '11',
    confirmedCncMillingEquipmentCount: '16',
    conventionalLathe6140Count: '1',
    conventionalMillingCount: '4',
    grindingCount: '5',
    visionMeasuringCount: '2',
    auxiliaryEachCount: '1',
  },
};

export const drawingFormatLabel =
  machiningFacts.capabilities.drawingFormats.join(', ');
