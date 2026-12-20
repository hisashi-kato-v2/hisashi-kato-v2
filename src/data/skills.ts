export const skills = {
  lead: "技術は課題に合わせて選びます。これまで扱ってきた主なものです。",
  groups: [
    {
      name: "Frontend",
      items: ["TypeScript", "JavaScript", "React", "Next.js", "Jotai", "TanStack Query", "Tailwind CSS", "shadcn/ui", "Chakra UI", "Storybook"],
    },
    { name: "Backend", items: ["Node.js", "C#", ".NET", "Prisma", "REST API", "OpenAPI"] },
    {
      name: "Infrastructure & Database",
      items: ["AWS", "Microsoft Azure", "Docker", "Terraform", "Cosmos DB", "Redis", "RDB"],
    },
    { name: "Testing & Development", items: ["Jest", "Testing Library", "GitHub", "Azure DevOps"] },
    { name: "AI Development Tools", items: ["Claude Code", "GitHub Copilot"] },
  ],
  /** 実務経験とは分けて表示する */
  exploring: {
    name: "実践・検討中のアプローチ",
    items: ["AI-assisted Development", "Spec-driven Development", "Harness Engineering"],
  },
};
