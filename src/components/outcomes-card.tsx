"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, Check, CreditCard, Globe, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const items = [
  { icon: Bot, key: "outcome_1", color: "text-emerald-500 bg-emerald-500/10" },
  { icon: Globe, key: "outcome_2", color: "text-sky-500 bg-sky-500/10" },
  { icon: Users, key: "outcome_3", color: "text-violet-500 bg-violet-500/10" },
  { icon: CreditCard, key: "outcome_4", color: "text-amber-500 bg-amber-500/10" },
];

/** Cartão que mostra, em linguagem simples, o que o cliente ganha. */
export const OutcomesCard = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [done, setDone] = useState(reduce ? items.length : 0);

  useEffect(() => {
    if (reduce) return setDone(items.length);
    setDone(0);
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setDone(n);
      if (n >= items.length) clearInterval(id);
    }, 700);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="w-full overflow-hidden rounded-2xl border bg-card/90 shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div>
          <p className="text-sm font-medium">{t("outcomes_title")}</p>
          <p className="text-xs text-muted-foreground">{t("outcomes_subtitle")}</p>
        </div>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary tabular-nums">
          {done}/{items.length}
        </span>
      </div>
      <ul className="space-y-2 p-4">
        {items.map(({ icon: Icon, key, color }, i) => {
          const ok = i < done;
          return (
            <li
              key={key}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-3 transition-colors duration-500",
                ok ? "bg-background" : "bg-muted/40"
              )}
            >
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg", color)}>
                <Icon className="size-5" />
              </span>
              <span className="flex-1 text-sm">
                <span className="block font-medium">{t(`${key}_title`)}</span>
                <span className="block text-xs text-muted-foreground">{t(`${key}_desc`)}</span>
              </span>
              <motion.span
                initial={false}
                animate={{ scale: ok ? 1 : 0.6, opacity: ok ? 1 : 0.25 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full",
                  ok ? "bg-emerald-500 text-white" : "border"
                )}
              >
                {ok && <Check className="size-3.5" strokeWidth={3} />}
              </motion.span>
            </li>
          );
        })}
      </ul>
      <div className="mx-4 mb-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-500"
          initial={false}
          animate={{ width: `${(done / items.length) * 100}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};
