/**
 * 連絡先。null の項目はサイトのどこにも表示されません。
 * 公開してよいことを確認できたものだけ設定してください（docs/TODO.md）。
 */
export type ContactLink = {
  label: string;
  url: string | null;
  /** 設定すると、リンクではなく問い合わせ用のボタンとして表示する */
  cta?: string;
};

// TODO: 公開用メールアドレスを設定する
const email: string | null = null;

// TODO: 外部の問い合わせフォーム（Googleフォームなど）を使う場合はURLを設定する
const formUrl: string | null = null;

// TODO: GitHub と X は、公開する場合にURLを設定する
const links: ContactLink[] = [
  { label: "GitHub", url: null },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/%E6%81%92-%E5%8A%A0%E8%97%A4-580462229/",
    cta: "LinkedInで相談する",
  },
  { label: "X", url: null },
];

export const contact = {
  email: email as string | null,
  formUrl: formUrl as string | null,
  links,
  lead: "まだ形になっていない段階のご相談も歓迎します。",
  text: "「何から手をつければよいか分からない」「社内で意見が分かれている」といった状況でも構いません。次の内容を分かる範囲で添えていただけると、お返事がスムーズです。",
  topics: ["事業やプロダクトの概要", "いま困っていること、実現したいこと", "希望する時期と関わり方"],
  emailLabel: "メールで相談する",
  emailSubject: "業務委託のご相談",
  formLabel: "フォームから相談する",
  pending: "お問い合わせ窓口は現在準備中です。",
};
