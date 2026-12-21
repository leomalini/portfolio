"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const series = [
  [38, 52, 45, 61, 58, 72, 66, 80, 74, 88, 83, 95],
  [44, 40, 56, 50, 64, 60, 70, 68, 79, 75, 86, 90],
];

/** Mock de dashboard com dados ilustrativos para o projeto Boca Rosa. */
export const DashboardDemo = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % series.length), 3200);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const bars = series[idx];
  const kpis = [
    { label: t("bocarosa_kpi_1"), value: idx ? "R$ 1,4M" : "R$ 1,2M", delta: idx ? "+18%" : "+12%" },
    { label: t("bocarosa_kpi_2"), value: idx ? "9.870" : "8.420", delta: idx ? "+9%" : "+7%" },
    { label: t("bocarosa_kpi_3"), value: idx ? "3,6%" : "3,2%", delta: idx ? "+0,4pp" : "+0,3pp" },
  ];

  return (
    <div ref={ref} className="w-full max-w-[420px] rounded-2xl border bg-background/95 p-4 shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{t("bocarosa_mock_title")}</span>
        <span className="flex gap-1 text-[10px]">
          {["7d", "30d"].map((p, i) => (
            <span
              key={p}
              className={`rounded-md px-2 py-0.5 transition-colors ${i === idx ? "bg-pink-500 text-white" : "bg-muted text-muted-foreground"}`}
            >
              {p}
            </span>
          ))}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border p-2.5">
            <p className="text-[10px] text-muted-foreground">{k.label}</p>
            <motion.p key={k.value} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-semibold tabular-nums">
              {k.value}
            </motion.p>
            <p className="mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="size-3" />
              {k.delta}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-32 items-end gap-1.5 rounded-xl border p-3">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-pink-500/70 to-rose-400"
            initial={false}
            animate={{ height: inView || reduce ? `${h}%` : "8%" }}
            transition={{ duration: 0.7, delay: reduce ? 0 : i * 0.03, ease: "easeOut" }}
          />
        ))}
      </div>
      <p className="mt-2 text-right text-[10px] text-muted-foreground">{t("bocarosa_mock_note")}</p>
    </div>
  );
};
