/**
 * 案件募集の状況。ここを書き換えるだけで Hero と Availability の表示が変わります。
 *
 * status:
 *   "open"    … 募集中
 *   "limited" … 条件により相談可
 *   "closed"  … 現在は受付停止
 */
type Status = "open" | "limited" | "closed";

const status = "open" as Status;

/** 例: "2027年4月から"。決まっていなければ "応相談" */
const startFrom = "応相談";

const statusText: Record<Status, { label: string; lead: string }> = {
  open: {
    label: "業務委託のご相談を受付中",
    lead: "現在、業務委託でのプロジェクト参画や、新規プロダクト開発に関するご相談を受け付けています。",
  },
  limited: {
    label: "内容により、ご相談可能",
    lead: "現在は稼働に限りがありますが、内容や時期によってはお引き受けできます。まずはご相談ください。",
  },
  closed: {
    label: "現在、新規のご相談は受付停止中",
    lead: "現在、新規のご依頼は受け付けていません。再開の際はこのページでお知らせします。",
  },
};

export const availability = {
  status,
  ...statusText[status],
  text: "ソフトウェア開発に限らず、プロダクト企画、要件定義、技術戦略など、事業と技術を横断するポジションもご相談ください。",
  /** 経験のある役割と、これから取り組みたい領域は必ず分けて記載する */
  interests: [
    {
      title: "経験を活かせる案件",
      items: [
        "新規事業・新規プロダクト開発",
        "テクニカルプロダクトマネージャー",
        "テックリード・リードエンジニア",
        "AIを活用した業務アプリケーション開発",
        "既存システムのモダナイゼーション",
      ],
    },
    {
      title: "これから広げたい領域",
      items: ["Forward Deployed Engineer（FDE）", "企業内のAI活用・DX推進", "開発組織全体の生産性向上"],
    },
  ],
  termsTitle: "希望する契約条件",
  terms: [
    { label: "契約", value: "業務委託契約（企業との直接契約を歓迎）" },
    { label: "インボイス", value: "適格請求書発行事業者として登録済み" },
    { label: "働き方", value: "リモートワーク中心" },
    { label: "稼働", value: "柔軟に相談可能" },
    { label: "開始時期", value: startFrom },
    { label: "単価・条件", value: "内容に応じて個別にご相談" },
  ],
};
