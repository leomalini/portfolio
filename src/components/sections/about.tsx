"use client";
import { motion } from "framer-motion";
import { Gauge, Repeat, Search, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCountUp } from "@/hooks/use-count-up";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const yearsSince = (start: Date) =>
  Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25));

const Stat = ({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) => {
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

export const About = () => {
  const { t } = useLanguage();

  const journey = [1, 2, 3, 4].map((n) => ({
    year: t(`journey_${n}_year`),
    text: t(`journey_${n}`),
  }));

  const values = [
    { icon: Search, title: t("value_1_title"), desc: t("value_1") },
    { icon: Repeat, title: t("value_2_title"), desc: t("value_2") },
    { icon: ShieldCheck, title: t("value_3_title"), desc: t("value_3") },
    { icon: Gauge, title: t("value_4_title"), desc: t("value_4") },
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
              <p>{t("about_p4")}</p>
              <p>{t("about_p5")}</p>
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
          </div>

          <div>
            <Reveal>
              <h3 className="text-sm font-medium">{t("journey_title")}</h3>
            </Reveal>
            <ol className="mt-5">
              {journey.map((step, i) => (
                <motion.li
                  key={step.year}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: 0.12 * i, duration: 0.4 }}
                  className="relative border-l pb-6 pl-6 last:pb-0"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-[6px] top-1 size-3 rounded-full",
                      i === 2
                        ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                        : i === 3
                          ? "bg-violet-500"
                          : "bg-primary"
                    )}
                  />
                  <span className="font-mono text-xs text-primary">{step.year}</span>
                  <p className="mt-1 text-muted-foreground">{step.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <Reveal className="mt-16">
          <h3 className="text-sm font-medium">{t("about_values_title")}</h3>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <SpotlightCard className="h-full">
                <div className="p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover/spot:-rotate-6 group-hover/spot:scale-110">
                    <Icon className="size-5" />
                  </span>
                  <h4 className="mt-4 font-medium">{title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground text-pretty">
                    {desc}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
