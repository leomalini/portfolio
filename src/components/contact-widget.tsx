"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Mail, MessageSquareText, X } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { useLanguage } from "@/contexts/LanguageContext";
import { site, whatsappLink } from "@/lib/site";

/** Botão flutuante no canto da tela com atalhos de contato. */
export const ContactWidget = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const item =
    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent";

  return (
    <div ref={panelRef} className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            id="contact-widget"
            role="dialog"
            aria-label={t("widget_title")}
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-72 origin-bottom-right rounded-2xl border bg-background/95 p-2 shadow-2xl backdrop-blur"
          >
            <div className="px-3 pb-2 pt-2">
              <p className="font-semibold">{t("widget_title")}</p>
              <p className="text-xs text-muted-foreground">{t("widget_subtitle")}</p>
            </div>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={item}>
              <span className="grid size-8 place-items-center rounded-lg bg-emerald-500/15">
                <WhatsappIcon className="size-4 text-emerald-500" />
              </span>
              WhatsApp
            </a>
            <button type="button" onClick={copyEmail} className={item}>
              <span className="grid size-8 place-items-center rounded-lg bg-primary/10">
                <Mail className="size-4 text-primary" />
              </span>
              <span className="flex-1 truncate">{site.email}</span>
              {copied ? (
                <Check className="size-4 text-emerald-500" />
              ) : (
                <Copy className="size-4 text-muted-foreground" />
              )}
              <span className="sr-only" aria-live="polite">
                {copied ? t("contact_copied") : t("contact_copy")}
              </span>
            </button>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={item}>
              <span className="grid size-8 place-items-center rounded-lg bg-sky-500/10">
                <LinkedinIcon className="size-4 text-sky-600 dark:text-sky-400" />
              </span>
              LinkedIn
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className={item}>
              <span className="grid size-8 place-items-center rounded-lg bg-violet-500/10">
                <MessageSquareText className="size-4 text-violet-500" />
              </span>
              {t("widget_form")}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="contact-widget"
        aria-label={open ? t("widget_close") : t("widget_open")}
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 300, damping: 20 }}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="relative grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/40 [animation-duration:2.5s] [animation-iteration-count:3] motion-reduce:hidden" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "chat"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="relative"
          >
            {open ? <X className="size-6" /> : <MessageSquareText className="size-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
};
