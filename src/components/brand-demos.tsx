"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Car, Check, Cookie, Droplet, Eye, FileText, Image as ImageIcon, Lightbulb, Palette, Plus, Search, ShoppingCart, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const useTicker = (length: number, ms: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % length), ms);
    return () => clearInterval(id);
  }, [inView, reduce, length, ms]);
  return { ref, i };
};

/** Mock de busca de seminovos (dados ilustrativos). */
export const CarSearchDemo = () => {
  const { t } = useLanguage();
  const filters = ["SUV", "Sedan", "Hatch"];
  const cars = [
    [
      { name: "SUV 1.0 Turbo", year: "2023", km: "28.000 km", price: "R$ 112.900" },
      { name: "SUV 1.3 Turbo", year: "2022", km: "41.000 km", price: "R$ 98.500" },
    ],
    [
      { name: "Sedan 2.0 Flex", year: "2023", km: "19.000 km", price: "R$ 124.900" },
      { name: "Sedan 1.5 Híbrido", year: "2024", km: "9.000 km", price: "R$ 159.900" },
    ],
    [
      { name: "Hatch 1.0 Flex", year: "2022", km: "35.000 km", price: "R$ 64.900" },
      { name: "Hatch 1.0 Turbo", year: "2023", km: "22.000 km", price: "R$ 79.900" },
    ],
  ];
  const { ref, i } = useTicker(filters.length, 2800);

  return (
    <div ref={ref} className="w-full max-w-[420px] rounded-2xl border bg-background/95 p-4 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2 rounded-xl border px-3 py-2 text-sm text-muted-foreground">
        <Search className="size-4" />
        <span className="flex-1">{t("aguia_mock_search")}</span>
        <SlidersHorizontal className="size-4" />
      </div>
      <div className="mt-3 flex gap-1.5">
        {filters.map((f, n) => (
          <span
            key={f}
            className={cn(
              "rounded-full px-3 py-1 text-xs transition-colors",
              n === i ? "bg-sky-600 text-white" : "bg-muted text-muted-foreground"
            )}
          >
            {f}
          </span>
        ))}
      </div>
      <div className="mt-3 grid gap-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {cars[i].map((c, n) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.35, delay: n * 0.08 }}
              className="flex items-center gap-3 rounded-xl border p-2.5"
            >
              <span className="grid h-12 w-16 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-sky-500/20 to-primary/10">
                <Car className="size-6 text-sky-600 dark:text-sky-400" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block truncate text-sm font-medium">{c.name}</span>
                <span className="block text-[11px] text-muted-foreground">
                  {c.year} · {c.km}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums">{c.price}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-2 text-right text-[10px] text-muted-foreground">{t("mock_illustrative")}</p>
    </div>
  );
};

/** Mock de CMS publicando conteúdo (dados ilustrativos). */
export const CmsDemo = () => {
  const { t } = useLanguage();
  const posts = [t("flamengo_mock_post_1"), t("flamengo_mock_post_2"), t("flamengo_mock_post_3")];
  const { ref, i } = useTicker(posts.length + 1, 1600);

  return (
    <div ref={ref} className="w-full max-w-[420px] overflow-hidden rounded-2xl border bg-background/95 shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <span className="text-sm font-medium">CMS · {t("flamengo_mock_content")}</span>
        <span className="rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-medium text-white">
          {t("flamengo_mock_publish")}
        </span>
      </div>
      <ul className="space-y-2 p-4">
        {posts.map((p, n) => {
          const live = n < i;
          return (
            <li key={p} className="flex items-center gap-3 rounded-xl border p-2.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-red-600/20 to-neutral-900/10">
                {n === 1 ? <ImageIcon className="size-5 text-red-600" /> : <FileText className="size-5 text-red-600" />}
              </span>
              <span className="flex-1 min-w-0 truncate text-sm">{p}</span>
              <motion.span
                initial={false}
                animate={{ opacity: 1 }}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors duration-500",
                  live
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {live ? <Check className="size-3" /> : <Eye className="size-3" />}
                {live ? t("flamengo_mock_live") : t("flamengo_mock_draft")}
              </motion.span>
            </li>
          );
        })}
      </ul>
      <p className="px-4 pb-3 text-right text-[10px] text-muted-foreground">{t("mock_illustrative")}</p>
    </div>
  );
};

/** Mock de vitrine com carrinho (dados ilustrativos). */
export const ShopDemo = () => {
  const { t } = useLanguage();
  const products = [
    { name: t("braveo_mock_p1"), pack: 12, price: "R$ 118,80", icon: Droplet, hue: "from-violet-500/30 to-fuchsia-400/20" },
    { name: t("braveo_mock_p2"), pack: 12, price: "R$ 154,80", icon: Palette, hue: "from-indigo-500/30 to-violet-400/20" },
    { name: t("braveo_mock_p3"), pack: 20, price: "R$ 89,00", icon: Cookie, hue: "from-fuchsia-500/30 to-pink-400/20" },
    { name: t("braveo_mock_p4"), pack: 10, price: "R$ 149,90", icon: Lightbulb, hue: "from-purple-500/30 to-indigo-400/20" },
  ];
  const { ref, i } = useTicker(products.length + 1, 1300);
  const inCart = Math.min(i, products.length);

  return (
    <div ref={ref} className="w-full max-w-[420px] rounded-2xl border bg-background/95 p-4 shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{t("braveo_mock_title")}</span>
        <span className="relative inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-2.5 py-1 text-[11px] font-medium text-white">
          <ShoppingCart className="size-3.5" />
          <motion.span key={inCart} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="tabular-nums">
            {inCart}
          </motion.span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {products.map((p, n) => {
          const added = n < inCart;
          return (
            <div key={p.name} className="rounded-xl border p-2">
              <div className={cn("grid h-16 place-items-center rounded-lg bg-gradient-to-br", p.hue)}>
                <p.icon className="size-6 text-violet-700/70 dark:text-violet-300/80" />
              </div>
              <p className="mt-2 truncate text-xs font-medium">{p.name}</p>
              <p className="truncate text-[10px] text-muted-foreground">
                {t("braveo_mock_pack").replace("{n}", String(p.pack))}
              </p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-xs font-semibold tabular-nums">{p.price}</span>
                <span
                  className={cn(
                    "grid size-5 place-items-center rounded-full text-white transition-colors duration-300",
                    added ? "bg-emerald-500" : "bg-violet-600"
                  )}
                >
                  {added ? <Check className="size-3" /> : <Plus className="size-3" />}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-right text-[10px] text-muted-foreground">{t("mock_illustrative")}</p>
    </div>
  );
};
