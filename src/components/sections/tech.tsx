"use client";
import { type ReactNode } from "react";
import { Database, FlaskConical, Triangle } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { ReactIcon } from "@/components/icons/react-icon";
import { NextIcon } from "@/components/icons/next-icon";
import { TypescriptIcon } from "@/components/icons/typescript-icon";
import { JavaScriptIcon } from "@/components/icons/javascript-icon";
import { TailwindIcon } from "@/components/icons/tailwind-icon";
import { CSharpIcon } from "@/components/icons/c-sharp-icon";
import { DotNetIcon } from "@/components/icons/dot-net-icon";
import { NodeIcon } from "@/components/icons/node-icon";
import { GraphqlIcon } from "@/components/icons/graphql-icon";
import { GitIcon } from "@/components/icons/git-icon";
import { GitHubIcon } from "@/components/icons/github-icon";
import { SeleniumIcon } from "@/components/icons/selenium";

type Tech = { name: string; icon: ReactNode };

const iconCls = "size-6";

const groups: { key: string; items: Tech[] }[] = [
  {
    key: "tech_frontend",
    items: [
      { name: "React", icon: <ReactIcon className={iconCls} /> },
      { name: "Next.js", icon: <NextIcon className={iconCls} /> },
      { name: "TypeScript", icon: <TypescriptIcon className={iconCls} /> },
      { name: "JavaScript", icon: <JavaScriptIcon className={iconCls} /> },
      { name: "Tailwind CSS", icon: <TailwindIcon className={iconCls} /> },
    ],
  },
  {
    key: "tech_backend",
    items: [
      { name: "C#", icon: <CSharpIcon className={iconCls} /> },
      { name: ".NET", icon: <DotNetIcon className={iconCls} /> },
      { name: "Node.js", icon: <NodeIcon className={iconCls} /> },
      { name: "GraphQL", icon: <GraphqlIcon className={iconCls} /> },
      {
        name: "SQL Server",
        icon: <Database className={`${iconCls} text-red-500`} />,
      },
    ],
  },
  {
    key: "tech_tools",
    items: [
      { name: "Git", icon: <GitIcon className={iconCls} /> },
      { name: "GitHub", icon: <GitHubIcon className={iconCls} /> },
      {
        name: "Vitest / TDD",
        icon: <FlaskConical className={`${iconCls} text-amber-500`} />,
      },
      { name: "Selenium", icon: <SeleniumIcon className={iconCls} /> },
      { name: "Vercel", icon: <Triangle className={`${iconCls} fill-current`} /> },
    ],
  },
];

const allTechs = groups.flatMap((g) => g.items);

export const Technologies = () => {
  const { t } = useLanguage();

  return (
    <section id="tech" className="py-20 md:py-28 bg-muted/40 border-y">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading eyebrow={t("tech_eyebrow")} title={t("tech_title")} />

        <div
          aria-hidden
          className="group relative mb-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
            {[...allTechs, ...allTechs].map((tech, i) => (
              <span
                key={i}
                className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium [&_svg]:size-5"
              >
                {tech.icon}
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {groups.map((group, i) => (
            <Reveal key={group.key} delay={i * 0.08}>
              <div className="h-full rounded-2xl border bg-card p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t(group.key)}
                </h3>
                <ul className="mt-5 grid gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-accent"
                    >
                      <span className="grid size-9 place-items-center rounded-lg border bg-background [&_svg]:max-h-6 [&_svg]:max-w-6">
                        {tech.icon}
                      </span>
                      <span className="text-sm font-medium">{tech.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
