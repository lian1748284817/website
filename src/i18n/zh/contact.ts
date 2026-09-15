import { drawingFormatLabel, machiningFacts } from '@data/machiningFacts';

export const contact = {
  eyebrow: '联系我们',
  title: '发送图纸或需求，获取加工评估',
  intro:
    '请提供图纸、材料、数量、表面处理和期望交期。项目工程师会根据结构、工艺、设备和检测要求评估加工方案。',
  sampleBadge: '邮件询价 / 暂不在线上传',
  primary: [
    {
      label: '询价邮箱',
      value: machiningFacts.contact.email,
      note: `用于接收 ${drawingFormatLabel} 等图纸和询价资料`,
      href: `mailto:${machiningFacts.contact.email}`,
    },
    {
      label: '联系电话',
      value: machiningFacts.contact.phoneDisplay,
      note: '适合确认紧急需求、交期和沟通方式',
      href: machiningFacts.contact.phoneHref,
    },
    {
      label: '联系人',
      value: machiningFacts.contact.contactNames.zh,
      note: `微信号：${machiningFacts.contact.wechatId}`,
      href: '',
    },
    {
      label: '营业时间',
      value: machiningFacts.contact.businessHours.zh,
      note: `工厂所在地区：${machiningFacts.company.location.zh}`,
      href: '',
    },
  ],
  quickTitle: '询价时请尽量提供',
  quickItems: [
    '图纸文件与版本',
    '材料牌号',
    '数量 / 批量',
    '表面与后处理',
    '关键尺寸与质量要求',
    '期望交期',
  ],
  formTitle: '询价信息模板',
  formNote: `当前网站暂不在线接收图纸。请将以下信息和附件发送至 ${machiningFacts.contact.email}，避免图纸上传中断或遗漏。`,
  fields: ['姓名 / 公司', '邮箱 / 电话', '国家或地区', '需求说明'],
  uploadTitle: '可接收图纸格式',
  uploadText: drawingFormatLabel,
  channelsTitle: '联系渠道',
  channels: [
    {
      title: '国内客户',
      method: '电话 / 微信',
      detail: `电话 ${machiningFacts.contact.phoneDisplay}；微信号 ${machiningFacts.contact.wechatId}。`,
    },
    {
      title: '海外客户',
      method: 'Email',
      detail: `请通过 ${machiningFacts.contact.email} 发送图纸包、询价表和项目资料。`,
    },
    {
      title: '日本客户',
      method: 'Email / LINE',
      detail: '可通过邮件发送日文图纸说明，并扫描下方 LINE 二维码建立联系。',
    },
  ],
  wechatTitle: '微信联系方式',
  wechatText:
    '国内客户可使用手机微信扫描二维码添加联系。添加时请注明公司、姓名和询价项目。',
  wechatQrAlt: '力凡机电微信联系二维码',
  lineTitle: 'LINE 联系方式',
  lineText:
    '日本及海外客户可使用手机 LINE 扫描二维码添加联系。发送消息时请注明公司、姓名和询价项目。',
  lineQrAlt: '力凡机电 LINE 联系二维码',
  processTitle: '收到需求后的沟通流程',
  process: [
    '确认图纸版本与需求',
    '评估材料、工艺与设备',
    '反馈报价和交期',
    '确认样件或批量安排',
  ],
  ctaText: `准备好资料后，请发送邮件至 ${machiningFacts.contact.email}，或在营业时间联系 ${machiningFacts.contact.phoneDisplay}。`,
  button: '请通过邮箱发送询价',
};
