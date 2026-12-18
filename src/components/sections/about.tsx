"use client";
import { Gauge, Repeat, Search, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/contexts/LanguageContext";

export const About = () => {
  const { t } = useLanguage();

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

        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-base md:text-lg text-muted-foreground text-pretty">
            <p>{t("about_p1")}</p>
            <p>{t("about_p2")}</p>
            <p>{t("about_p3")}</p>
          </Reveal>

          <div>
            <Reveal>
              <h3 className="text-sm font-medium">{t("about_values_title")}</h3>
            </Reveal>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
        </div>
      </div>
    </section>
  );
};
