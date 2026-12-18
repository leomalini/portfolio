"use client";
import { motion } from "framer-motion";
import { ArrowRight, Bot, CreditCard, Globe, LayoutDashboard } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { goToContact } from "@/lib/site";

export const Services = () => {
  const { t } = useLanguage();

  const services = [
    { key: "ai", icon: Bot, accent: "from-primary/20 to-violet-500/20 text-primary" },
    { key: "sites", icon: Globe, accent: "from-sky-500/20 to-cyan-500/20 text-sky-500" },
    { key: "crm", icon: LayoutDashboard, accent: "from-violet-500/20 to-fuchsia-500/20 text-violet-500" },
    { key: "pay", icon: CreditCard, accent: "from-emerald-500/20 to-teal-500/20 text-emerald-500" },
  ];

  const steps = [1, 2, 3, 4].map((n) => ({
    title: t(`process_${n}`),
    desc: t(`process_${n}_desc`),
  }));

  return (
    <section id="services" className="relative py-20 md:py-28 bg-muted/40 border-y overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t("services_eyebrow")}
          title={t("services_title")}
          description={t("services_subtitle")}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map(({ key, icon: Icon, accent }, i) => (
            <Reveal key={key} delay={(i % 2) * 0.08}>
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col p-6 md:p-7">
                  <span
                    className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${accent} transition-transform duration-300 group-hover/spot:-rotate-6 group-hover/spot:scale-110`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">
                    {t(`service_${key}_title`)}
                  </h3>
                  <p className="mt-2 text-muted-foreground text-pretty">
                    {t(`service_${key}_desc`)}
                  </p>
                  <p className="mt-auto pt-5 font-mono text-xs text-muted-foreground">
                    {t(`service_${key}_tags`)}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="text-lg font-semibold">{t("process_title")}</h3>
        </Reveal>
        <ol className="relative mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-gradient-to-r from-primary via-violet-500 to-emerald-500 md:block"
          />
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.25 * i, duration: 0.4 }}
              className="relative flex gap-4 md:block"
            >
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border bg-background font-mono text-sm font-semibold">
                {i + 1}
              </span>
              <div className="md:mt-4">
                <h4 className="font-medium">{step.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground text-pretty">
                  {step.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center">
          <Button size="lg" className="rounded-full px-6" onClick={() => goToContact("project")}>
            {t("audience_client_cta")}
            <ArrowRight />
          </Button>
        </Reveal>
      </div>
    </section>
  );
};
