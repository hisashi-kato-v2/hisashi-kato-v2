/**
 * 代表実績。experienceId は experiences.ts の id と対応する。
 * 具体的な数値は、公開の了承が取れたものだけを書く（このリポジトリは公開されている）。
 */
export const achievements = {
  lead: "立ち上げ、プロダクトマネジメント、生成AI、既存システムの改善。代表的な4つの仕事です。",
  linkLabel: "経歴で詳しく見る",
  items: [
    {
      category: "新規プロダクト開発",
      title: "医療機関向けWeb予約システムの新規開発で、部門年間MVPを受賞",
      text: "企画段階から参画し、要件提案、技術選定、設計、実装までを一貫して担当。医療機器メーカー在籍中の2021年に受賞しました。",
      experienceId: "medical-products",
    },
    {
      category: "テクニカルPdM",
      title: "大手飲食店情報サービスで、予約管理プロダクトの要求を仕様に",
      text: "複雑な予約管理業務を整理し、要求定義から仕様策定、開発ディレクション、外部ベンダーとの調整までを担当しました。",
      experienceId: "restaurant-saas",
    },
    {
      category: "生成AI",
      title: "企業向け生成AIプロダクトのWeb版を立ち上げ、開発チームをリード",
      text: "企業向けチャット・社内情報検索プロダクトで、自ら設計・実装しながら、技術方針の策定とメンバーの育成を担いました。",
      experienceId: "generative-ai",
    },
    {
      category: "モダナイゼーション",
      title: "レガシーフロントエンドの段階的な移行を計画し、開発環境を改善",
      text: "ビルド時間を大幅に短縮し、実装指針とテスト環境を整備。調剤薬局向け業務システムのUI刷新では、開発チームのリーダーを務めました。",
      experienceId: "medical-products",
    },
  ],
};
