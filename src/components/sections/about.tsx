"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, CheckCircle2, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCountUp } from "@/hooks/use-count-up";
import { cn } from "@/lib/utils";
import { goToContact, site } from "@/lib/site";

const yearsSince = (start: Date) =>
  Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25));

const Stat = ({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) => {
  const { ref, value } = useCountUp(target);
  return (
    <div className="rounded-2xl border bg-card p-4 md:p-5">
      <span
        ref={ref}
        className="block text-3xl md:text-4xl font-semibold tracking-tight tabular-nums"
      >
        {value}
        {suffix}
      </span>
      <span className="mt-1 block text-xs md:text-sm text-muted-foreground">
        {label}
      </span>
    </div>
  );
};

type Audience = "job" | "client";

export const About = () => {
  const { t } = useLanguage();
  const [audience, setAudience] = useState<Audience>("client");

  const journey = [1, 2, 3, 4].map((n) => ({
    year: t(`journey_${n}_year`),
    text: t(`journey_${n}`),
  }));

  const pitch = {
    job: {
      title: t("audience_job_title"),
      items: [1, 2, 3, 4].map((n) => t(`audience_job_${n}`)),
      cta: t("audience_job_cta"),
      cta2: t("audience_job_cta2"),
      href2: "#experience",
    },
    client: {
      title: t("audience_client_title"),
      items: [1, 2, 3, 4].map((n) => t(`audience_client_${n}`)),
      cta: t("audience_client_cta"),
      cta2: t("audience_client_cta2"),
      href2: "#services",
    },
  }[audience];

  const tabs: { id: Audience; label: string; icon: typeof Rocket }[] = [
    { id: "client", label: t("audience_client"), icon: Rocket },
    { id: "job", label: t("audience_job"), icon: Briefcase },
  ];

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading eyebrow={t("about_eyebrow")} title={t("about_title")} />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <Reveal className="space-y-5 text-base md:text-lg text-muted-foreground text-pretty">
              <p>{t("about_p1")}</p>
              <p>{t("about_p2")}</p>
              <p>{t("about_p3")}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 grid grid-cols-3 gap-3">
              <Stat
                target={yearsSince(site.careerStart)}
                suffix="+"
                label={t("stat_years")}
              />
              <Stat target={3} label={t("stat_products")} />
              <Stat target={2} label={t("stat_companies")} />
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <h3 className="text-sm font-medium">{t("journey_title")}</h3>
              <ol className="mt-5 grid gap-0 sm:grid-cols-4">
                {journey.map((step, i) => (
                  <motion.li
                    key={step.year}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 * i, duration: 0.4 }}
                    className="relative border-l pl-4 pb-5 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-4 sm:pr-3"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -left-[5px] top-1 size-2.5 rounded-full sm:-top-[5px] sm:left-0",
                        i === journey.length - 1
                          ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                          : "bg-primary"
                      )}
                    />
                    <span className="font-mono text-xs text-primary">
                      {step.year}
                    </span>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {step.text}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="lg:sticky lg:top-24 rounded-3xl border bg-card p-2 shadow-sm">
              <p className="px-4 pt-4 text-sm text-muted-foreground">
                {t("audience_label")}
              </p>
              <div
                role="tablist"
                aria-label={t("audience_label")}
                className="mx-2 mt-3 grid grid-cols-2 rounded-2xl bg-muted p-1"
              >
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={audience === id}
                    onClick={() => setAudience(id)}
                    className={cn(
                      "relative flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      audience === id
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {audience === id && (
                      <motion.span
                        layoutId="audience-pill"
                        className="absolute inset-0 rounded-xl bg-background shadow-sm"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon className="relative size-4" />
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>

              <div role="tabpanel" className="p-4 md:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={audience}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="text-xl font-semibold tracking-tight">
                      {pitch.title}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {pitch.items.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 * i + 0.1 }}
                          className="flex gap-3 text-sm md:text-base"
                        >
                          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                          <span className="text-pretty">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button
                        className="rounded-full"
                        onClick={() =>
                          goToContact(audience === "job" ? "job" : "project")
                        }
                      >
                        {pitch.cta}
                        <ArrowRight />
                      </Button>
                      <Button asChild variant="outline" className="rounded-full">
                        <a href={pitch.href2}>{pitch.cta2}</a>
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
