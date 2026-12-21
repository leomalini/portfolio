"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BarChart3, CalendarRange, Database, LineChart, Bot, CalendarDays, Car, Check, CreditCard, Scale, ShoppingBag, Trophy, Users } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { Reveal } from "@/components/reveal";
import { Tag } from "@/components/tag";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { DashboardDemo } from "@/components/dashboard-demo";
import { useLanguage } from "@/contexts/LanguageContext";
import { useProjects } from "@/utils/projects";
import { cn } from "@/lib/utils";

/** Simula o atendimento do AdvTool: cliente pergunta do processo → IA responde → cobrança → pago. */
const ChatDemo = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 6 : 0);

  useEffect(() => {
    if (reduce) return setStep(6);
    if (!inView) return;
    const id = setInterval(() => setStep((s) => (s >= 8 ? 0 : s + 1)), 1300);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const pt = language === "pt";
  const bubble = "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm shadow-sm";
  const enter = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 } };

  return (
    <div ref={ref} className="relative w-full max-w-sm rounded-3xl border bg-background/95 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-emerald-500/15">
          <WhatsappIcon className="size-5 text-emerald-500" />
        </span>
        <div className="text-sm">
          <p className="font-medium">AdvTool</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400">online</p>
        </div>
      </div>
      <div className="flex h-[340px] flex-col justify-end gap-2.5 overflow-hidden p-4">
        <AnimatePresence initial={false}>
          <motion.div key="q" layout {...enter} className={cn(bubble, "self-end rounded-br-md bg-emerald-500/15")}>
            {pt ? "Oi! Tem novidade no meu processo?" : "Hi! Any news on my case?"}
          </motion.div>
          {(step === 1 || step === 4) && (
            <motion.div key={`typing-${step}`} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className={cn(bubble, "flex gap-1 self-start rounded-bl-md bg-muted")}>
              {[0, 1, 2].map((d) => (
                <span key={d} className="size-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div key="a" layout {...enter} className={cn(bubble, "self-start rounded-bl-md bg-muted")}>
              <span className="mb-1 flex items-center gap-1 text-[11px] font-medium text-primary">
                <Bot className="size-3" /> {t("advtool_mock_ai")}
              </span>
              {pt ? "Sim! Houve uma nova movimentação hoje: a audiência foi marcada." : "Yes! There was a new update today: the hearing has been scheduled."}
            </motion.div>
          )}
          {step >= 3 && (
            <motion.div key="case" layout {...enter} className="flex items-center gap-3 self-start rounded-2xl rounded-bl-md border bg-card px-3.5 py-2.5 text-xs shadow-sm">
              <Scale className="size-4 shrink-0 text-violet-500" />
              <div>
                <p className="font-medium">{pt ? "Processo nº 0001234-56" : "Case no. 0001234-56"}</p>
                <p className="text-muted-foreground">{pt ? "Audiência marcada" : "Hearing scheduled"}</p>
              </div>
            </motion.div>
          )}
          {step >= 5 && (
            <motion.div key="link" layout {...enter} className={cn(bubble, "flex items-center gap-2 self-start rounded-bl-md border bg-card")}>
              <CreditCard className="size-4 shrink-0 text-primary" />
              <span className="text-xs">{pt ? "Honorários em aberto: link de pagamento" : "Pending fee: payment link"}</span>
            </motion.div>
          )}
          {step >= 6 && (
            <motion.div key="paid" layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex items-center gap-2 self-center rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <Check className="size-3.5" /> {t("advtool_mock_paid")}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const FeaturedProject = () => {
  const { t } = useLanguage();
  const features = [
    { icon: Scale, label: t("advtool_feature_1") },
    { icon: Users, label: t("advtool_feature_2") },
    { icon: CalendarDays, label: t("advtool_feature_3") },
    { icon: CreditCard, label: t("advtool_feature_4") },
    { icon: BarChart3, label: t("advtool_feature_5") },
    { icon: Bot, label: t("advtool_feature_6") },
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
        <p className="mt-3 text-muted-foreground text-pretty">{t("advtool_description")}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary">
                <Icon className="size-4 text-primary" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden border-t bg-gradient-to-br from-primary/10 via-violet-500/10 to-emerald-500/10 p-6 sm:p-10 lg:border-l lg:border-t-0">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
        <div aria-hidden className="relative w-full flex justify-center">
          <ChatDemo />
        </div>
      </div>
    </article>
  );
};

const BocaRosaProject = () => {
  const { t } = useLanguage();
  const features = [
    { icon: Database, label: t("bocarosa_feature_1") },
    { icon: BarChart3, label: t("bocarosa_feature_2") },
    { icon: LineChart, label: t("bocarosa_feature_3") },
    { icon: CalendarRange, label: t("bocarosa_feature_4") },
  ];

  return (
    <article className="relative grid overflow-hidden rounded-3xl border bg-card lg:grid-cols-2">
      <div className="relative order-last flex min-h-[340px] items-center justify-center overflow-hidden border-t bg-gradient-to-br from-pink-500/15 via-rose-400/10 to-amber-300/10 p-6 sm:p-10 lg:order-first lg:border-r lg:border-t-0">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
        <div aria-hidden className="relative flex w-full justify-center">
          <DashboardDemo />
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <div className="flex flex-wrap gap-2">
          <span className="w-fit rounded-full bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-600 dark:text-pink-400">
            {t("project_featured")}
          </span>
          <span className="w-fit rounded-full border px-3 py-1 text-xs text-muted-foreground">
            {t("bocarosa_internal")}
          </span>
        </div>
        <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight">
          {t("bocarosa_title")}
        </h3>
        <p className="mt-3 text-muted-foreground text-pretty">{t("bocarosa_description")}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary">
                <Icon className="size-4 text-pink-500" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

const WorkProjects = () => {
  const { t } = useLanguage();
  const items = [
    {
      key: "aguia",
      url: "https://aguiabrancaseminovos.com.br/",
      icon: Car,
      gradient: "from-sky-500/25 via-primary/10 to-transparent",
      iconColor: "text-sky-500",
      techs: ["Next.js", "React", "TypeScript", "C#", ".NET"],
    },
    {
      key: "braveo",
      url: "https://braveoshop.com.br/",
      icon: ShoppingBag,
      gradient: "from-violet-500/25 via-fuchsia-500/10 to-transparent",
      iconColor: "text-violet-500",
      techs: ["React", "TypeScript", "GraphQL", "C#", ".NET"],
    },
    {
      key: "flamengo",
      url: "https://www.flamengo.com.br/",
      icon: Trophy,
      gradient: "from-red-500/25 via-rose-500/10 to-transparent",
      iconColor: "text-red-500",
      techs: ["Next.js", "React", "TypeScript", "CMS"],
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map(({ key, url, icon: Icon, gradient, iconColor, techs }, i) => (
        <Reveal key={key} delay={i * 0.08}>
          <SpotlightCard className="h-full">
            <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${gradient}`} aria-hidden />
            <div className="relative flex h-full flex-col p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl border bg-background shadow-sm transition-transform duration-300 group-hover/spot:scale-110">
                  <Icon className={`size-6 ${iconColor}`} />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 after:content-['']"
                >
                  {t(`${key}_title`)}
                </a>
              </h3>
              <p className="mt-2 text-muted-foreground text-pretty">{t(`${key}_desc`)}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {techs.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                {t("projects_visit")}
                <ArrowUpRight className="size-4 transition-transform group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5" />
              </span>
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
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

        <Reveal className="mt-8">
          <BocaRosaProject />
        </Reveal>

        <Reveal className="mt-16 mb-6">
          <h3 className="text-lg font-semibold">{t("projects_work")}</h3>
        </Reveal>
        <WorkProjects />

        <Reveal className="mt-16 mb-6">
          <h3 className="text-lg font-semibold">{t("projects_more")}</h3>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 4) * 0.08} className="h-full">
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
