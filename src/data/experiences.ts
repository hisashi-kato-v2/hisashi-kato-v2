export type Project = {
  /** ページ内リンクと、将来の詳細ページのURLに使う */
  id: string;
  /** 年単位で書く。例: "2025年 – 2026年" */
  period: string;
  title: string;
  /** 匿名化した表記。社名・サービス名は公開可否を確認するまで書かない */
  industry: string;
  role: string;
  summary: string;
  /** 主な成果。確認できたものだけを書く */
  result?: string;
  /** 開閉式の詳細。title を付けるとグループに分けて表示する */
  work: { title?: string; items: string[] }[];
  tech: string[];
};

export type CareerStage = { title: string; period: string; projects: Project[] };

const stages: CareerStage[] = [
  {
    title: "フリーランス",
    period: "2023年 – 現在",
    projects: [
      {
        id: "medical-cloud",
        period: "2026年 – 現在",
        title: "医療系クラウドシステムの技術改善",
        industry: "医療IT",
        role: "ソフトウェアエンジニア",
        summary: "プロダクト横断の技術基盤部門で、医療関連システムの性能改善と開発基盤の整備を担当しています。",
        work: [
          {
            items: [
              "APIパフォーマンス分析",
              "複数エンドポイントの横断的な調査",
              "ボトルネックの特定と改善施策の検討",
              "社内デスクトップアプリの開発・改修",
              "ハーネスエンジニアリング環境の整備",
            ],
          },
        ],
        tech: ["C#", ".NET", "Azure", "Cosmos DB", "Redis", "Docker", "Azure DevOps", "GitHub Copilot"],
      },
      {
        id: "restaurant-saas",
        period: "2025年 – 2026年",
        title: "飲食店向けSaaSのプロダクトマネジメント",
        industry: "大手飲食店情報サービス",
        role: "テクニカルPdM",
        summary:
          "予約管理プロダクトの要求定義から開発ディレクションまでを担当。事業側の要求と技術的な実現可能性の双方を踏まえ、ビジネスサイドと開発チームの橋渡しを担いました。",
        work: [
          {
            items: [
              "要求定義",
              "業務設計・業務整理",
              "要件定義・仕様策定",
              "開発ディレクション",
              "外部ベンダーとの折衝・調整",
              "外部サービス連携に関する機能企画",
              "複雑な予約管理業務の要件整理",
              "AIを活用した議事録作成・要求定義支援",
            ],
          },
        ],
        tech: [],
      },
      {
        id: "automotive-system",
        period: "2025年",
        title: "新規業務システムの立ち上げ",
        industry: "自動車",
        role: "リードフロントエンド",
        summary: "要件が十分に固まっていない立ち上げ期に参画。要求定義と画面設計から、技術選定、初期ロードマップの策定までを担当しました。",
        work: [
          {
            items: [
              "要求定義・要件定義",
              "画面設計",
              "UI/UX設計",
              "フロントエンド技術選定",
              "初期ロードマップ策定",
              "フロントエンド領域の意思決定",
            ],
          },
        ],
        tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "AWS"],
      },
      {
        id: "video-platform",
        period: "2025年",
        title: "BtoB動画プラットフォームの開発",
        industry: "BtoB SaaS",
        role: "ソフトウェアエンジニア",
        summary: "営業・マーケティング向けの動画プラットフォームで、PdMとの仕様具体化から実装までを担当。フロントエンドを軸に、一部バックエンドも開発しました。",
        work: [
          {
            items: [
              "PdMとの要件整理・仕様具体化",
              "UI刷新",
              "レスポンシブ対応",
              "外部サービス連携",
              "動画関連機能開発",
              "テスト容易性を考慮した設計",
              "フロントエンド・バックエンド開発",
            ],
          },
        ],
        tech: ["React", "Next.js", "TypeScript", "Node.js", "Prisma", "Chakra UI", "OpenAPI", "Jest", "AWS"],
      },
      {
        id: "education-frontend",
        period: "2024年",
        title: "教育系プロダクトのフロントエンド改善",
        industry: "EdTech",
        role: "リードフロントエンド",
        summary: "教育系Webプロダクトで、機能開発と並行して、フロントエンドの設計改善と技術的負債の解消をリードしました。",
        work: [
          {
            items: [
              "フロントエンドアーキテクチャ改善",
              "フレームワークのバージョンアップ",
              "コンポーネント設計の改善",
              "技術的負債の解消",
              "タスク分解",
              "チームの技術方針策定",
              "他職種との要件調整",
            ],
          },
        ],
        tech: ["React", "Next.js", "TypeScript", "Jotai", "Jest", "Testing Library", "Storybook", "Chromatic", "GCP"],
      },
      {
        id: "engineering-setup",
        period: "2024年",
        title: "新規事業における開発組織の立ち上げ準備",
        industry: "自社ITプロダクトの立ち上げを目指す企業",
        role: "1人目エンジニア・開発責任者候補",
        summary: "開発組織の立ち上げ初期に、技術と体制の両面の準備を担当しました。",
        work: [
          {
            items: [
              "開発体制の整備",
              "新規プロダクトの技術選定",
              "既存PoCの改善",
              "アーキテクチャの検討",
              "開発ツールの整備",
              "オフショア開発に向けた準備",
            ],
          },
        ],
        tech: [],
      },
      {
        id: "generative-ai",
        period: "2023年 – 2024年",
        title: "生成AIプロダクトの開発・チームリード",
        industry: "AIスタートアップ",
        role: "リードフロントエンド",
        summary: "生成AIを活用した企業向けチャット・社内情報検索プロダクトの開発に参画。自ら設計・実装を行いながら、フロントエンドチームをリードしました。",
        result: "生成AIプロダクトのWeb版を立ち上げ",
        work: [
          {
            items: [
              "フロントエンド技術方針の策定",
              "設計・実装",
              "企画サイドとの要件調整",
              "タスク分解・コードレビュー",
              "メンバーのマネジメント・育成",
              "画像・動画解析アプリケーションの開発",
            ],
          },
        ],
        tech: ["React", "Next.js", "TypeScript", "GraphQL", "Tailwind CSS", "Zustand", "AWS Lambda"],
      },
    ],
  },
  {
    title: "会社員",
    period: "2016年 – 2023年",
    projects: [
      {
        id: "medical-products",
        period: "2018年 – 2023年",
        title: "医療関連システム・新規プロダクト開発",
        industry: "医療機器メーカー",
        role: "ソフトウェアエンジニア、リードフロントエンド、開発チームリーダー",
        summary: "電子カルテ、医療機関向けWebサービス、調剤薬局向け業務システムなどの開発に従事。新規開発と既存システムの刷新の両方を経験しました。",
        result: "2021年 部門年間MVPを受賞、レガシーフロントエンドのビルド時間を大幅に短縮",
        work: [
          {
            title: "医療機関向けWeb予約システムの新規開発",
            items: ["企画段階からの参画", "要件提案・技術選定", "設計・実装"],
          },
          {
            title: "既存システムのモダナイゼーション",
            items: [
              "レガシーフロントエンドの段階的移行計画策定",
              "調剤薬局向け業務システムのUI刷新",
              "開発チームのリーダー",
              "実装指針・開発環境・テスト環境の整備",
            ],
          },
          {
            title: "その他の取り組み",
            items: [
              "電子カルテの機能開発",
              "外部サービス連携",
              "技術面接官・採用評価基準策定",
              "外部委託からの開発内製化支援",
              "業務要件の整理",
              "外部ベンダーとの調整",
            ],
          },
        ],
        tech: [
          "C#", ".NET", "JavaScript", "TypeScript", "Vue.js", "Nuxt.js", "AngularJS", "Angular", "PHP", "Blazor",
          "Oracle", "PostgreSQL", "Azure", "GCP",
        ],
      },
      {
        id: "manufacturing-system",
        period: "2016年 – 2018年",
        title: "業務システムの保守・刷新",
        industry: "大手電機メーカーグループSIer",
        role: "システムエンジニア",
        summary: "製造業向け輸出手配システムの保守・運用と追加開発、Javaへのリニューアルプロジェクトに従事しました。",
        work: [
          {
            items: [
              "基本設計・詳細設計",
              "実装・単体テスト・結合テスト",
              "システムの保守・運用",
              "ユーザーからの問い合わせ対応・データ調査",
              "PL/SQL・COBOL中心の既存システムからJava / Strutsへの移行",
              "画面・処理のパフォーマンス改善",
              "外部作業者への技術支援・受入検査",
              "WBS作成・進捗管理",
            ],
          },
        ],
        tech: ["Java", "Struts", "PL/SQL", "COBOL", "Oracle", "JavaScript", "jQuery", "UNIX", "JP1"],
      },
    ],
  },
];

export const experiences = {
  lead: "SIer、事業会社、フリーランスと立場を変えながら、2016年から開発に携わっています。",
  note: "守秘義務に配慮し、企業名とサービス名は伏せて掲載しています。",
  labels: { result: "主な成果", details: "担当内容と使用技術", detailsWithoutTech: "担当内容", work: "主な取り組み", tech: "使用技術" },
  stages,
};
