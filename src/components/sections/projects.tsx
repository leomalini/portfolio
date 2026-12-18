"use client";
import { Bot, Check, CreditCard, MessageCircle } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { useLanguage } from "@/contexts/LanguageContext";
import { useProjects } from "@/utils/projects";

const FeaturedProject = () => {
  const { t } = useLanguage();

  const features = [
    { icon: CreditCard, label: t("advtool_feature_1") },
    { icon: MessageCircle, label: t("advtool_feature_2") },
    { icon: Bot, label: t("advtool_feature_3") },
  ];

  return (
    <article className="relative grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-2">
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          {t("project_featured")}
        </span>
        <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight">
          {t("advtool_title")}
        </h3>
        <p className="mt-3 text-muted-foreground text-pretty">
          {t("advtool_description")}
        </p>
        <ul className="mt-6 space-y-3">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary">
                <Icon className="size-4 text-primary" />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {["InfinitePay", "WhatsApp", "IA / AI"].map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      {/* Ilustração do fluxo: pagamento → WhatsApp → IA */}
      <div
        aria-hidden
        className="relative flex min-h-[320px] items-center justify-center overflow-hidden border-t bg-gradient-to-br from-primary/10 via-violet-500/10 to-emerald-500/10 p-6 sm:p-10 lg:border-l lg:border-t-0"
      >
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
        <div className="relative w-full max-w-sm space-y-4">
          <div className="flex items-center gap-3 rounded-2xl border bg-background/90 p-4 shadow-lg backdrop-blur">
            <span className="grid size-10 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Check className="size-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">{t("advtool_mock_paid")}</p>
              <p className="text-xs text-muted-foreground">InfinitePay</p>
            </div>
            <span className="font-mono text-sm font-semibold">R$ 350,00</span>
          </div>

          <div className="ml-6 rounded-2xl border bg-background/90 p-4 shadow-lg backdrop-blur">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <WhatsappIcon className="size-4 text-emerald-500" />
              WhatsApp
            </div>
            <p className="mt-2 w-fit rounded-xl rounded-tl-sm bg-emerald-500/15 px-3 py-2 text-sm">
              {t("advtool_mock_msg")}
            </p>
          </div>

          <div className="mr-6 rounded-2xl border bg-background/90 p-4 shadow-lg backdrop-blur">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Bot className="size-4 text-primary" />
              {t("advtool_mock_ai")}
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-full rounded-full bg-primary/20" />
              <div className="h-2 w-4/5 rounded-full bg-primary/15" />
              <div className="h-2 w-3/5 rounded-full bg-primary/10" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const Projects = () => {
  const { t } = useLanguage();
  const projects = useProjects();

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t("projects_eyebrow")}
          title={t("projects_title")}
          description={t("projects_subtitle")}
        />

        <Reveal>
          <FeaturedProject />
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.08} className="h-full">
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
