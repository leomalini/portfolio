import { useLanguage } from "@/contexts/LanguageContext";

export interface Position {
  title: string;
  period: string;
  current: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface Experience {
  key: string;
  company: { name: string; url: string; description: string };
  positions: Position[];
}

export const useExperiences = (): Experience[] => {
  const { t } = useLanguage();

  return [
    {
      key: "globalsys",
      company: {
        name: "Globalsys",
        url: "https://globalsys.com.br/",
        description: t("globalsys_description"),
      },
      positions: [
        {
          current: true,
          title: t("globalsys_position"),
          period: t("globalsys_period"),
          responsibilities: [1, 2, 3, 4, 5, 6, 7].map((n) =>
            t(`globalsys_responsibility_${n}`)
          ),
          technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "C#",
            ".NET",
            "GraphQL",
            "CMS",
            "Tailwind CSS",
          ],
        },
        {
          current: false,
          title: t("globalsys_position_2"),
          period: t("globalsys_period_2"),
          responsibilities: [1, 2, 3].map((n) =>
            t(`globalsys_responsibility2_${n}`)
          ),
          technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "GraphQL",
            "Tailwind CSS",
          ],
        },
      ],
    },
    {
      key: "leaf",
      company: {
        name: "Leaf",
        url: "https://leaf.com.br/",
        description: t("leaf_description"),
      },
      positions: [
        {
          current: false,
          title: t("leaf_position"),
          period: t("leaf_period"),
          responsibilities: [1, 2, 3].map((n) => t(`leaf_responsibility_${n}`)),
          technologies: ["C#", ".NET", "Windows Forms", "Selenium", "RPA"],
        },
      ],
    },
  ];
};
