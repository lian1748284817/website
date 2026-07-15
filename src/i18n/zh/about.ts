import { machiningFacts } from '@data/machiningFacts';

export const about = {
  eyebrow: '关于力凡',
  title: '专注精密机械加工的 OEM 制造企业',
  intro: `${machiningFacts.companyNames.zh}成立于 ${machiningFacts.company.foundedYear} 年，核心团队拥有二十余年行业经验。公司以精密 CNC 加工、磨削和定制金属零部件制造为核心，为国内外客户提供从图纸评审、加工、表面处理到品质检测的一站式服务。`,
  proofTitle: '企业概况',
  proofPoints: [
    {
      label: '成立年份',
      value: machiningFacts.company.foundedYear,
      description: '扎根东莞精密制造产业，为国内外客户提供 OEM 加工服务。',
    },
    {
      label: '生产车间',
      value: `约 ${machiningFacts.company.workshopAreaSquareMeters} m²`,
      description: '配置 CNC、钻攻、铣削、磨削和辅助加工设备。',
    },
    {
      label: '团队规模',
      value: `约 ${machiningFacts.company.employeeCount} 人`,
      description: 'CNC 采用两班制，支持样件、小批量和批量订单。',
    },
    {
      label: '团队经验',
      value: `${machiningFacts.company.teamExperienceYears} 年`,
      description: '核心团队长期从事高要求精密零配件加工与交付。',
    },
  ],
  positioningTitle: '公司定位',
  positioningBody:
    '力凡机电是一家面向图纸和定制需求的精密机械加工企业。产品应用于自动化设备、无人机、影像设备、机器人、医疗设备、汽车及其他精密制造场景。我们以品质为核心、以交付为承诺，通过设备配置、工艺评审和检测记录，为客户提供稳定、可靠的精密零部件加工解决方案。',
  confirmTitle: '服务与生产概况',
  confirmItems: [
    '支持来图加工与来样评估',
    '支持单件样品、小批量试制与批量生产',
    'CNC 生产采用两班制',
    '支持中文、英文和日文网站信息及询价沟通',
  ],
  principlesTitle: '服务理念',
  principles: [
    {
      title: '以图纸为起点',
      description:
        '报价前确认图纸版本、材料、数量、关键尺寸、表面处理和交期，减少加工过程中的理解偏差。',
    },
    {
      title: '以品质为核心',
      description:
        '通过首件检验、过程抽检和最终检验控制质量，并按订单需要提供尺寸或检验记录。',
    },
    {
      title: '以交付为承诺',
      description:
        '结合材料、工艺、设备负载和批量给出可执行的交期，常规订单参考交期为 7–15 天。',
    },
  ],
  workshopTitle: '工厂与生产概况',
  workshopIntro:
    '公司在东莞市道滘镇设有约 1000 平方米生产车间，配备 CNC 加工、钻攻、铣削、磨削、表面准备和检测设备。',
  workshopItems: [
    {
      title: '生产车间',
      description: '约 1000 平方米生产空间，CNC 两班制运行。',
    },
    {
      title: '加工设备',
      description: '5 台 850 型 CNC 与 11 台 650 型钻攻设备组成主要加工配置。',
    },
    {
      title: '检测与质量',
      description: '配置影像仪、高度仪、粗糙度仪、硬度计及常用精密量具。',
    },
  ],
  flowTitle: '合作沟通路径',
  flow: [
    '发送图纸、材料、数量和表面处理要求',
    '评审尺寸、公差、结构、设备匹配和检测重点',
    '确认加工方案、报价、交期和质量资料要求',
    '按样件或批量计划组织生产、检验与交付',
  ],
  ctaTitle: '有图纸或零件需求？联系项目工程师',
  ctaText: `可将 ${machiningFacts.capabilities.drawingFormats.join('、')} 等文件发送至 ${machiningFacts.contact.email}，并注明材料、数量、表面处理和期望交期。`,
};
