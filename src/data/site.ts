/** 公開している言語。path は公開先のルートからのパス */
export const languages = [
  { lang: "ja", label: "日本語", path: "" },
  { lang: "en", label: "English", path: "en/" },
];

export const site = {
  lang: "ja",
  ogLocale: "ja_JP",
  title: "加藤 恒 | フリーランスソフトウェアエンジニア・テクニカルPdM",
  description:
    "ソフトウェアエンジニアとテクニカルPdMの両方の経験を持つフリーランス、加藤 恒のサイトです。新規プロダクトの要件定義から設計・実装、既存システムの刷新、AI活用まで、業務委託で支援します。",
  ogImage: "og.png",
  ogImageAlt: "加藤 恒 — ビジネスとテクノロジーをつなぎ、プロダクトを前に進める。",
  /**
   * Google Search Console の所有権確認（HTMLタグ方式）。
   * 発行されたタグの content の値だけを入れる。未設定なら null
   */
  googleSiteVerification: "-rnbu-Q_fgovM2OzKjFQLl-TjvFgMezpxMmTIP4qgFc" as string | null,
  /**
   * Google タグマネージャーのコンテナID（GTM-…）。GA4 などのタグは GTM 側で設定する。
   * 本番ビルドでだけ読み込む。未設定なら null
   */
  googleTagManagerId: "GTM-N8WJMGBB" as string | null,
  /** アクセス解析を使っていることの告知（Google アナリティクスの規約で必要） */
  analyticsNotice: {
    text: "当サイトでは、アクセス解析のために Google アナリティクスを使用しています。データの収集には Cookie を利用しています。",
    linkLabel: "Google によるデータの使用について",
    url: "https://policies.google.com/technologies/partner-sites?hl=ja",
  },
  skipLink: "本文へ移動",
  menuLabel: "メニュー",
  navLabel: "メインナビゲーション",
  backToTop: "ページの先頭へ",
  contactCta: "お問い合わせ",
  heroCta: "プロジェクトを相談する",
  heroSubCta: "実績を見る",
  /** 並び順はページ上のセクション順。inNav: false はヘッダーに出さない */
  sections: {
    about: { title: "About", inNav: true },
    services: { title: "Services", inNav: true },
    achievements: { title: "Selected Achievements", navTitle: "Achievements", inNav: true },
    experience: { title: "Experience", inNav: true },
    stack: { title: "Tech Stack", inNav: false },
    availability: { title: "Availability", inNav: true },
    contact: { title: "Contact", inNav: false },
  },
};
