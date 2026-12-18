"use client";
import { Code2, Server, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import { useProjects } from "@/utils/projects";

const yearsSince = (start: Date) =>
  Math.floor(
    (Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  );

export const About = () => {
  const { t } = useLanguage();
  const projects = useProjects();

  const stats = [
    { value: `${yearsSince(site.careerStart)}+`, label: t("stat_years") },
    { value: `${projects.length + 1}`, label: t("stat_projects") },
    { value: "2", label: t("stat_companies") },
  ];

  const services = [
    { icon: Code2, title: t("service_web_title"), desc: t("service_web_desc") },
    { icon: Server, title: t("service_api_title"), desc: t("service_api_desc") },
    {
      icon: Workflow,
      title: t("service_auto_title"),
      desc: t("service_auto_desc"),
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading eyebrow={t("about_eyebrow")} title={t("about_title")} />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-base md:text-lg text-muted-foreground text-pretty">
            <p>{t("about_p1")}</p>
            <p>{t("about_p2")}</p>

            <dl className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-primary/40 pl-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd suppressHydrationWarning className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                    {s.value}
                  </dd>
                  <dd className="mt-1 text-xs md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="grid gap-4">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="group flex gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-medium">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
