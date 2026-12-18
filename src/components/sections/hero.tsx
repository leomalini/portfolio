"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Bot, Code2, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GitHubIcon } from "@/components/icons/github-icon";
import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { EmailIcon } from "@/components/icons/email-icon";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { RotatingWords } from "@/components/rotating-words";
import { useLanguage } from "@/contexts/LanguageContext";
import { site, whatsappLink } from "@/lib/site";

export const socialLinks = [
  { label: "GitHub", href: site.github, icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, icon: LinkedinIcon },
  { label: "E-mail", href: `mailto:${site.email}`, icon: EmailIcon },
  { label: "WhatsApp", href: whatsappLink(), icon: WhatsappIcon },
];

export const Hero = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" as const, delay },
  });

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1fr_auto] md:px-8">
        <div>
          <motion.div {...item(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {t("hero_badge")}
            </span>
          </motion.div>

          <motion.h1
            {...item(0.1)}
            className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {t("hero_greeting")} Leonardo.
            <span className="mt-3 block text-[1.6rem] leading-tight text-muted-foreground sm:text-4xl lg:text-5xl">
              {t("hero_build")}{" "}
              <RotatingWords
                words={[
                  t("hero_word_1"),
                  t("hero_word_2"),
                  t("hero_word_3"),
                  t("hero_word_4"),
                ]}
              />
            </span>
          </motion.h1>

          <motion.p
            {...item(0.2)}
            className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty"
          >
            {t("hero_headline")}
          </motion.p>

          <motion.div
            {...item(0.35)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" className="rounded-full px-6">
              <Link href="#contact">
                {t("hero_cta_contact")}
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-6"
            >
              <Link href="#services">
                {t("hero_cta_services")}
                <ArrowDownRight />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            {...item(0.45)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" />
              {t("hero_location")}
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <ul className="flex items-center gap-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="grid size-9 place-items-center rounded-full transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto w-40 sm:w-60 md:w-72 order-first md:order-none"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/40 via-violet-500/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border bg-card p-2 shadow-xl">
            <Image
              src="/images/profile.jpeg"
              alt={t("hero_photo_alt")}
              width={400}
              height={400}
              priority
              className="aspect-square w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <div className="absolute -left-6 top-8 hidden animate-float rounded-xl border bg-background/90 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur sm:flex items-center gap-2">
            <Bot className="size-4 text-primary" />
            {t("hero_word_1")}
          </div>
          <div className="absolute -right-4 bottom-10 hidden animate-float rounded-xl border bg-background/90 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur [animation-delay:1.5s] sm:flex items-center gap-2">
            <Code2 className="size-4 text-violet-500" />
            React · .NET
          </div>
        </motion.div>
      </div>
    </section>
  );
};
