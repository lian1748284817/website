import { machiningFacts } from '@data/machiningFacts';

export const common = {
  siteName: `${machiningFacts.brand} 精密加工`,
  title: `${machiningFacts.companyNames.zh} | 精密 CNC 加工`,
  description:
    '东莞市力凡机电科技有限公司专注精密 CNC 加工、数控铣削、磨削及定制金属零部件 OEM 制造，服务自动化、无人机、影像、机器人、医疗和汽车等行业。',
  nav: {
    home: '首页',
    about: '关于我们',
    capabilities: '加工能力',
    equipment: '设备展示',
    cases: '案例展示',
    quality: '质量控制',
    contact: '联系我们',
  },
  cta: {
    inquiry: '发送图纸询价',
    capabilities: '查看加工能力',
    contact: '联系我们',
    cases: '查看案例',
  },
  pageIntro: {
    about: '了解力凡机电的企业定位、生产规模、服务行业、团队经验与合作方式。',
    capabilities:
      '了解 CNC 铣削、三轴与四轴加工、磨削、钻孔攻牙、材料、表面处理及从样件到批量的生产能力。',
    equipment:
      '了解公司的 CNC 加工、钻攻、铣削、磨削、辅助加工和检测设备配置。',
    cases:
      '通过匿名化案例了解不锈钢精密夹具与摄像头相关零件的材料、批量、加工难点和质量关注点。',
    quality:
      '从图纸确认、首件检验、过程抽检到最终检验，以清晰流程和检测记录控制加工质量。',
    contact:
      '发送图纸、材料、数量、表面处理和交期要求，由项目工程师评估加工方案。',
  },
  placeholders: {
    card: '相关实景图片将在完成公开审核后更新。',
    footerNote: '专注精密零部件加工与 OEM 制造。',
    contactEmail: `邮箱：${machiningFacts.contact.email}`,
    contactPhone: `电话：${machiningFacts.contact.phoneDisplay}`,
    contactAddress: `工厂所在地区：${machiningFacts.company.location.zh}`,
  },
};
