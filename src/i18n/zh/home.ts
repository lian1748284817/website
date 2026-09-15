import { machiningFacts } from '@data/machiningFacts';

export const home = {
  heroTitle: '精密 CNC 加工与定制金属零部件 OEM 制造',
  heroSubtitle:
    '从图纸评审、精密加工、表面处理到品质检测，为自动化、无人机、影像、机器人、医疗和汽车等领域的世界500强企业提供稳定、高效的精密零部件加工服务。',
  capabilitiesTitle: '加工能力',
  equipmentTitle: '设备与生产配置',
  casesTitle: '代表性加工案例',
  qualityTitle: '清晰可执行的质量控制流程',
  contactTitle: '发送图纸、材料和数量，获取加工评估',
  advantages: [
    `${machiningFacts.equipment.confirmedCncMillingEquipmentCount} 台 850 型 CNC 与 650 型钻攻设备`,
    '支持三轴、四轴、磨削、钻孔与攻牙等加工工艺',
    '图纸确认、首件检验、过程抽检与最终检验',
    `约 ${machiningFacts.company.employeeCount} 人团队，支持样件、小批量与批量生产`,
  ],
  capabilityCards: [
    {
      title: 'CNC 铣削',
      description:
        '适用于板类、壳体、支架、夹具和复杂型腔零件，可结合图纸评估 800×500 mm 的铣削尺寸。',
    },
    {
      title: '三轴与四轴加工',
      description:
        '三轴与四轴设备用于多面、孔位、曲面及复杂结构加工，减少重复装夹带来的误差。',
    },
    {
      title: '精密磨削',
      description:
        '配置磨削设备，用于平面、配合面和高表面质量要求零件的精加工。',
    },
    {
      title: '钻孔与攻牙',
      description: '650 型钻攻设备支持孔系、螺纹及批量零件的稳定加工。',
    },
    {
      title: '材料与表面处理',
      description:
        '常做 6061、7075 铝合金和 304、316 不锈钢，并可配套多种表面及后处理。',
    },
    {
      title: '样件到批量生产',
      description: `最小订单量可从 ${machiningFacts.capabilities.minimumOrderQuantity} 件起，支持小批量试制与万件级批量订单评估。`,
    },
  ],
  equipmentPreview: [
    {
      category: 'CNC 加工设备',
      name: '850 型 CNC 加工设备',
      quantity: `${machiningFacts.equipment.cnc850Count} 台`,
      purpose: '用于精密铣削、多面加工、型腔、孔系和夹具类零件。',
    },
    {
      category: 'CNC 钻攻设备',
      name: '650 型钻攻设备',
      quantity: `${machiningFacts.equipment.drillTap650Count} 台`,
      purpose: '用于钻孔、攻牙及批量零件的高效稳定加工。',
    },
    {
      category: '检测设备与量具',
      name: '影像仪、高度仪及精密量具',
      quantity: '多类配置',
      purpose: '用于尺寸、孔位、形位、表面粗糙度和硬度等检查。',
    },
  ],
  casePreview: [
    {
      title: '摄像头用 SUS420 精密零件',
      industry: '影像设备',
      material: 'SUS420',
      process: 'CNC 加工 + 磨削',
      feature: '关注细小圆角、边缘完整性及批量一致性。',
    },
    {
      title: '消费电子摄像头精密夹具',
      industry: '消费电子',
      material: '不锈钢',
      process: '精密 CNC 加工',
      feature: '重点控制微小毛刺、装配接触面和放大检查结果。',
    },
    {
      title: 'SUS304 非磁性精密夹具',
      industry: '精密装配',
      material: 'SUS304',
      process: 'CNC 加工 + 精密磨削',
      feature: '重点控制平行度、平面度和夹具工作面的稳定性。',
    },
  ],
  qualityWorkflow: [
    {
      step: '01',
      title: '图纸确认',
      description: '确认图纸版本、材料、数量、关键尺寸和表面处理要求。',
    },
    {
      step: '02',
      title: '首件检验',
      description: '首件加工完成后检查关键尺寸与外观，确认后再继续生产。',
    },
    {
      step: '03',
      title: '过程抽检',
      description: '生产过程中按加工风险检查尺寸漂移、刀具状态和毛刺。',
    },
    {
      step: '04',
      title: '最终检验',
      description: '出货前检查尺寸、外观、数量和包装，并按需要提供记录。',
    },
  ],
};
