"use client";
import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { useLanguage } from "@/contexts/LanguageContext";
import { useExperiences } from "@/utils/experiences";

export const Experiences = () => {
  const experiences = useExperiences();
  const { t, language } = useLanguage();

  return (
    <section id="experience" className="py-20 md:py-28 bg-muted/40 border-y">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t("experience_eyebrow")}
          title={t("experience_title")}
        />
        <Reveal className="-mt-4 mb-8">
          <Button asChild variant="outline" className="rounded-full">
            <a href={site.resume[language]} download>
              <Download />
              {t("resume_download")}
            </a>
          </Button>
        </Reveal>

        <ol className="space-y-6">
          {experiences.map((exp) => (
            <li key={exp.key}>
              <Reveal>
                <article className="grid gap-6 rounded-2xl border bg-card p-6 md:grid-cols-[220px_1fr] md:gap-10 md:p-8">
                  <header>
                    <a
                      href={exp.company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-xl font-semibold tracking-tight hover:text-primary"
                    >
                      {exp.company.name}
                      <ArrowUpRight className="size-4 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                    <p className="mt-2 text-sm text-muted-foreground text-pretty">
                      {exp.company.description}
                    </p>
                  </header>

                  <ol className="relative space-y-8 border-l pl-6">
                    {exp.positions.map((pos) => (
                      <li key={pos.title} className="relative">
                        <span
                          aria-hidden
                          className={
                            pos.current
                              ? "absolute -left-[31px] top-1.5 size-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                              : "absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-muted-foreground/40 bg-card"
                          }
                        />
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="font-medium text-lg">{pos.title}</h3>
                          {pos.current && (
                            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                              {t("experience_current")}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                          {pos.period}
                        </p>
                        <ul className="mt-4 space-y-2 text-sm md:text-base text-muted-foreground">
                          {pos.responsibilities.map((r) => (
                            <li key={r} className="flex gap-3">
                              <span
                                aria-hidden
                                className="mt-2.5 h-px w-3 shrink-0 bg-primary/60"
                              />
                              <span className="text-pretty">{r}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {pos.technologies.map((tech) => (
                            <Tag key={tech}>{tech}</Tag>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
