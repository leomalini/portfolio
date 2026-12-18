"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./icons/github-icon";
import { Tag } from "./tag";
import { type ProjectCardProps } from "@/types/project-card.type";
import { useLanguage } from "@/contexts/LanguageContext";

export const ProjectCard = ({
  description,
  img,
  techs,
  title,
  urlRepository,
  urlSite,
}: ProjectCardProps) => {
  const { t } = useLanguage();
  const primaryUrl = urlSite || urlRepository;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
        <Image
          src={img}
          alt={`${t("project_screenshot_alt")} ${title}`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground text-pretty">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {techs.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="relative z-10 mt-auto flex items-center gap-4 pt-5 text-sm font-medium">
          {urlSite && (
            <a
              href={urlSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4"
            >
              {t("project_live")}
              <ArrowUpRight className="size-4" />
            </a>
          )}
          {urlRepository && (
            <a
              href={urlRepository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
              {t("project_code")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
