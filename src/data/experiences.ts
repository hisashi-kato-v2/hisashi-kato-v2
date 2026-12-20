export type Project = {
  title: string;
  /** 匿名化した表記。社名・サービス名は公開可否を確認するまで書かない */
  client: string;
  /** 例: "2024年4月 – 2025年3月"。null の間は表示されない */
  period: string | null;
  text: string;
  role: string;
  work: string[];
  tech: string[];
};

export type CareerStage = { period: string; title: string; projects: Project[] };

// TODO: 各プロジェクトの参画時期を確認して period に設定する（docs/TODO.md）
const stages: CareerStage[] = [
  {
    period: "2023年10月 – 現在",
    title: "フリーランス",
    projects: [
      {
        title: "新規業務システムの開発",
        client: "自動車関連企業",
        period: null,
        text: "社内向けの検索・データ可視化プラットフォームの新規開発に参画。実装だけでなく、要件整理や画面設計などの上流工程にも関わりました。",
        role: "要件整理、画面設計、フロントエンド設計・開発",
        work: [
          "業務要件の整理",
          "ワイヤーフレームの作成",
          "UI/UX設計",
          "ナビゲーション設計",
          "フロントエンドアーキテクチャの設計",
          "新規機能開発",
        ],
        tech: ["Next.js App Router", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      },
      {
        title: "BtoB動画プラットフォームの開発",
        client: "BtoB SaaSスタートアップ",
        period: null,
        text: "BtoB向け動画プラットフォームの開発に参画。新機能の仕様検討から、フロントエンド、バックエンドの実装までを横断して担当しました。",
        role: "仕様検討、フロントエンド・バックエンド開発",
        work: [
          "プロダクトのUI刷新",
          "レスポンシブ対応",
          "動画関連機能の開発",
          "セキュリティ関連機能の開発",
          "MediaPipeを活用した映像処理",
          "既存機能の改善",
          "新機能の仕様検討・実装",
        ],
        tech: ["React", "Next.js", "TypeScript", "Node.js", "Prisma", "Chakra UI", "AWS"],
      },
      {
        title: "教育系プロダクトのフロントエンド開発",
        client: "教育系テクノロジー企業",
        period: null,
        text: "フロントエンドリードとして参画。既存プロダクトの開発を進めながら、技術的負債の解消とアーキテクチャの改善に取り組みました。",
        role: "フロントエンドリード",
        work: [
          "フロントエンドアーキテクチャの改善",
          "状態管理の設計",
          "コンポーネント設計",
          "テスト環境の整備",
          "技術的負債の解消",
          "開発品質の向上",
        ],
        tech: ["Next.js", "React", "TypeScript", "Jotai", "Storybook", "Jest"],
      },
      {
        title: "医療系クラウドシステムの性能改善",
        client: "医療関連のクラウドシステム",
        period: null,
        text: "大規模なシステムの開発プロジェクトに参画。APIのパフォーマンスを分析し、ボトルネックの特定と改善施策の検討を担当しました。",
        role: "パフォーマンス分析、改善提案",
        work: [
          "APIパフォーマンス分析",
          "複数エンドポイントの横断的な調査",
          "レスポンスタイムの分析",
          "N+1問題の調査",
          "非同期処理に関する課題の調査",
          "アーキテクチャや実装の改善提案",
        ],
        tech: ["C#", ".NET 8", "Azure", "Cosmos DB", "Redis", "Docker", "Azure DevOps"],
      },
    ],
  },
  {
    period: "独立前",
    title: "会社員",
    projects: [
      {
        title: "医療関連システムの開発",
        client: "医療機器メーカー",
        period: null,
        text: "正社員として、電子カルテをはじめとした医療関連システムの開発に従事。医療業界特有の複雑な業務要件と、高い品質・信頼性が求められる開発を経験しました。",
        role: "システム開発",
        work: [],
        tech: [],
      },
    ],
  },
];

export const experiences = {
  lead: "業界も、組織の大きさも、開発の段階も異なる現場で。",
  note: "守秘義務に配慮し、企業名とサービス名は伏せて掲載しています。",
  labels: { role: "担当", work: "主な取り組み", tech: "使用技術" },
  stages,
};
