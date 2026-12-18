import { useLanguage } from "@/contexts/LanguageContext";
import { type ProjectCardProps } from "@/types/project-card.type";

export const useProjects = (): ProjectCardProps[] => {
  const { t } = useLanguage();

  return [
    {
      urlSite: "https://manzoli-services.vercel.app/",
      img: "/images/Manzoli.png",
      title: t("manzoli_services_title"),
      description: t("manzoli_services_description"),
      techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      urlSite: "https://tdd-todo-list.vercel.app/",
      img: "/images/tdd-image.png",
      title: t("tdd_todo_title"),
      description: t("tdd_todo_description"),
      techs: ["React", "Vite", "TypeScript", "Vitest", "Testing Library"],
      urlRepository: "https://github.com/leomalini/tdd-todo-list",
    },
    {
      img: "/images/Contatos.png",
      title: t("contact_system_title"),
      description: t("contact_system_description"),
      techs: ["ASP.NET MVC", "C#", "SQL Server", "Entity Framework"],
      urlRepository: "https://github.com/leomalini/Sistema-CadastroContatos",
    },
    {
      img: "/images/NLW.png",
      title: t("nlw_connect_title"),
      description: t("nlw_connect_description"),
      techs: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      urlRepository: "https://github.com/leomalini/NLW-Connect",
    },
    {
      urlSite: "https://leonardocoradini.vercel.app/",
      img: "/images/portfolioImg.png",
      title: t("personal_portfolio_title"),
      description: t("personal_portfolio_description"),
      techs: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      urlRepository: "https://github.com/leomalini/portfolio",
    },
  ];
};
