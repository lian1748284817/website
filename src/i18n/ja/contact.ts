import { machiningFacts } from '@data/machiningFacts';

const drawingFormatLabel =
  machiningFacts.capabilities.drawingFormats.join('、');

export const contact = {
  eyebrow: 'お問い合わせ',
  title: '図面を送付して加工可否をご相談ください',
  intro:
    '図面、材料、数量、表面処理、希望納期をご提示ください。形状、工程、設備適合性、検査要求を技術担当が確認します。',
  sampleBadge: 'メール見積 / オンラインアップロード未対応',
  primary: [
    {
      label: '見積メール',
      value: machiningFacts.contact.email,
      note: `${drawingFormatLabel}形式の図面と見積資料を受け付けます`,
      href: `mailto:${machiningFacts.contact.email}`,
    },
    {
      label: '電話',
      value: machiningFacts.contact.phoneDisplay,
      note: '緊急案件、納期、連絡方法の確認にご利用ください',
      href: machiningFacts.contact.phoneHref,
    },
    {
      label: '担当者',
      value: machiningFacts.contact.contactNames.ja,
      note: `WeChat ID：${machiningFacts.contact.wechatId}`,
      href: '',
    },
    {
      label: '営業時間',
      value: machiningFacts.contact.businessHours.ja,
      note: `工場所在地：${machiningFacts.company.location.ja}`,
      href: '',
    },
  ],
  quickTitle: 'お問い合わせ時にご提示ください',
  quickItems: [
    '図面ファイル・版数',
    '材料規格',
    '数量 / ロット',
    '表面処理・後処理',
    '重要寸法・品質要求',
    '希望納期',
  ],
  formTitle: 'お問い合わせ情報',
  formNote: `現在、図面のオンラインアップロードには対応していません。下記情報と添付ファイルを${machiningFacts.contact.email}へお送りください。`,
  fields: ['お名前 / 会社名', 'メール / 電話', '国・地域', 'ご依頼内容'],
  uploadTitle: '対応図面形式',
  uploadText: drawingFormatLabel,
  channelsTitle: '連絡方法',
  channels: [
    {
      title: '中国国内のお客様',
      method: '電話 / WeChat',
      detail: `電話 ${machiningFacts.contact.phoneDisplay}、WeChat ID ${machiningFacts.contact.wechatId}。`,
    },
    {
      title: '海外のお客様',
      method: 'Email',
      detail: `図面、見積依頼書、案件資料を${machiningFacts.contact.email}へお送りください。`,
    },
    {
      title: '日本のお客様',
      method: 'Email / LINE',
      detail:
        '日本語の図面説明はメールで送付し、下のLINE QRコードからもご連絡いただけます。',
    },
  ],
  wechatTitle: 'WeChat（微信）でのお問い合わせ',
  wechatText:
    '中国国内のお客様は、スマートフォンのWeChatでQRコードを読み取ってください。会社名、お名前、お問い合わせ内容をお知らせください。',
  wechatQrAlt: 'LIFAN WeChatお問い合わせQRコード',
  lineTitle: 'LINEでのお問い合わせ',
  lineText:
    '日本・海外のお客様は、LINEアプリでQRコードを読み取ってください。最初のメッセージに会社名、お名前、案件概要をご記載ください。',
  lineQrAlt: 'LIFAN LINEお問い合わせQRコード',
  processTitle: 'お問い合わせ後の流れ',
  process: [
    '図面版数と要求を確認',
    '材料・工程・設備を検討',
    '見積と納期を回答',
    '試作または量産計画を確認',
  ],
  ctaText: `資料を${machiningFacts.contact.email}へ送付するか、営業時間内に${machiningFacts.contact.phoneDisplay}へご連絡ください。`,
  button: 'メールで見積依頼を送る',
};
