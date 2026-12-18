"use client";
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { GitHubIcon } from "@/components/icons/github-icon";
import { useLanguage } from "@/contexts/LanguageContext";
import { site, whatsappLink, type ContactIntent } from "@/lib/site";
import { cn } from "@/lib/utils";

type Channel = "email" | "whatsapp";

export const Contact = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const [intent, setIntent] = useState<ContactIntent>("project");
  const [picked, setPicked] = useState<string[]>([]);

  useEffect(() => {
    const onIntent = (e: Event) => setIntent((e as CustomEvent<ContactIntent>).detail);
    window.addEventListener("contact-intent", onIntent);
    return () => window.removeEventListener("contact-intent", onIntent);
  }, []);

  const serviceOptions = ["ai", "sites", "crm", "pay"].map((k) => ({
    key: k,
    label: t(`service_${k}_title`),
  }));
  const toggleService = (label: string) =>
    setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as
      | HTMLButtonElement
      | null;
    const channel = (submitter?.value as Channel) || "email";
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const subject =
      String(data.get("subject") || "").trim() ||
      t(intent === "job" ? "form_subject_job" : "form_subject_project");
    const message = String(data.get("message") || "").trim();

    if (!name || !message) {
      setError(true);
      return;
    }
    setError(false);

    const body = [
      `${t("form_greeting")} ${name}${company ? ` (${company})` : ""}.`,
      intent === "project" && picked.length
        ? `${t("form_services_label")}: ${picked.join(", ")}`
        : "",
      message,
    ]
      .filter(Boolean)
      .join("\n\n");

    if (channel === "whatsapp") {
      window.open(
        whatsappLink(`*${subject}*\n\n${body}`),
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    }
  };

  const channels = [
    {
      label: t("contact_whatsapp"),
      value: "+55 (27) 98883-0747",
      href: whatsappLink(),
      icon: WhatsappIcon,
      color: "text-emerald-500",
    },
    {
      label: t("contact_linkedin"),
      value: "in/leonardo-malini-coradini",
      href: site.linkedin,
      icon: LinkedinIcon,
      color: "text-sky-600 dark:text-sky-400",
    },
    {
      label: t("contact_github"),
      value: "@leomalini",
      href: site.github,
      icon: GitHubIcon,
      color: "text-foreground",
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t("contact_eyebrow")}
          title={t("contact_title")}
          description={t("contact_subtitle")}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="space-y-4">
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="size-4" />
                {t("contact_email")}
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 block break-all text-xl md:text-2xl font-semibold tracking-tight hover:text-primary"
              >
                {site.email}
              </a>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={copyEmail}
                className="mt-4 rounded-full"
              >
                {copied ? <Check className="text-emerald-500" /> : <Copy />}
                <span aria-live="polite">
                  {copied ? t("contact_copied") : t("contact_copy")}
                </span>
              </Button>
            </div>

            <ul className="grid gap-3">
              {channels.map(({ label, value, href, icon: Icon, color }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-secondary">
                      <Icon className={`size-5 ${color}`} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-medium">{label}</span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="h-full rounded-2xl border bg-card p-6 md:p-8"
              aria-describedby="form-hint"
            >
              <h3 className="text-lg font-semibold">{t("form_title")}</h3>
              <div className="mt-6 grid gap-5">
                <fieldset className="grid gap-2">
                  <legend className="mb-2 text-sm font-medium">{t("form_intent")}</legend>
                  <div className="grid grid-cols-2 rounded-xl bg-muted p-1">
                    {(["project", "job"] as const).map((id) => (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={intent === id}
                        onClick={() => setIntent(id)}
                        className={cn(
                          "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          intent === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {intent === id && (
                          <motion.span
                            layoutId="intent-pill"
                            className="absolute inset-0 rounded-lg bg-background shadow-sm"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className="relative">
                          {t(id === "project" ? "form_intent_project" : "form_intent_job")}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                {intent === "project" && (
                  <motion.fieldset
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="grid gap-2 overflow-hidden"
                  >
                    <legend className="mb-2 text-sm font-medium">{t("form_services")}</legend>
                    <div className="flex flex-wrap gap-2">
                      {serviceOptions.map(({ key, label }) => {
                        const on = picked.includes(label);
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleService(label)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all active:scale-95",
                              on
                                ? "border-primary bg-primary/10 text-primary"
                                : "text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                            )}
                          >
                            {on && <Check className="size-3.5" />}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </motion.fieldset>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    {t("form_name")}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder={t("form_name_ph")}
                    className="h-11"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="company" className="text-sm font-medium">
                    {t("form_company")}
                  </label>
                  <Input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    placeholder={t("form_company_ph")}
                    className="h-11"
                  />
                </div>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    {t("form_subject")}
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder={t(intent === "job" ? "form_subject_job" : "form_subject_project")}
                    className="h-11"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    {t("form_message")}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder={t(intent === "job" ? "form_message_ph_job" : "form_message_ph")}
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {t("form_error")}
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="submit"
                    name="channel"
                    value="email"
                    size="lg"
                    className="flex-1 rounded-full"
                  >
                    <Send />
                    {t("form_send_email")}
                  </Button>
                  <Button
                    type="submit"
                    name="channel"
                    value="whatsapp"
                    size="lg"
                    variant="outline"
                    className="flex-1 rounded-full"
                  >
                    <WhatsappIcon className="text-emerald-500" />
                    {t("form_send_whatsapp")}
                  </Button>
                </div>
                <p id="form-hint" className="text-xs text-muted-foreground">
                  {t("form_hint")}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
