"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

type Token = { text: string; cls?: string };

const k = "text-violet-500 dark:text-violet-400";
const s = "text-emerald-600 dark:text-emerald-400";
const p = "text-sky-600 dark:text-sky-400";
const m = "text-muted-foreground";

/** Janela de editor que "digita" um objeto TypeScript sobre o Leonardo. */
export const CodeWindow = () => {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const pt = language === "pt";

  const lines: Token[][] = [
    [{ text: "const ", cls: k }, { text: "leonardo" }, { text: " = {", cls: m }],
    [{ text: "  role", cls: p }, { text: ": ", cls: m }, { text: '"Full Stack Developer"', cls: s }, { text: ",", cls: m }],
    [{ text: "  location", cls: p }, { text: ": ", cls: m }, { text: '"Espírito Santo, BR"', cls: s }, { text: ",", cls: m }],
    [{ text: "  frontend", cls: p }, { text: ": [", cls: m }, { text: '"React"', cls: s }, { text: ", ", cls: m }, { text: '"Next.js"', cls: s }, { text: ", ", cls: m }, { text: '"TS"', cls: s }, { text: "],", cls: m }],
    [{ text: "  backend", cls: p }, { text: ": [", cls: m }, { text: '"C#"', cls: s }, { text: ", ", cls: m }, { text: '".NET"', cls: s }, { text: ", ", cls: m }, { text: '"GraphQL"', cls: s }, { text: "],", cls: m }],
    [{ text: "  builds", cls: p }, { text: ": [", cls: m }, { text: pt ? '"IA"' : '"AI"', cls: s }, { text: ", ", cls: m }, { text: '"sites"', cls: s }, { text: ", ", cls: m }, { text: '"CRMs"', cls: s }, { text: "],", cls: m }],
    [{ text: "  focus", cls: p }, { text: ": [", cls: m }, { text: '"UX"', cls: s }, { text: ", ", cls: m }, { text: '"performance"', cls: s }, { text: "],", cls: m }],
    [{ text: "};", cls: m }],
  ];

  const total = lines.reduce((n, l) => n + l.reduce((a, t) => a + t.text.length, 0) + 1, 0);
  const [shown, setShown] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce) return setShown(total);
    setShown(0);
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= total) {
          clearInterval(id);
          return n;
        }
        return n + 2;
      });
    }, 22);
    return () => clearInterval(id);
  }, [total, reduce, language]);

  let left = shown;
  return (
    <div className="w-full overflow-hidden rounded-2xl border bg-card/90 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-400/80" />
        <span className="size-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">leonardo.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-sm" aria-hidden>
        {lines.map((line, i) => {
          const lineLen = line.reduce((a, t) => a + t.text.length, 0) + 1;
          const visible = Math.max(0, Math.min(left, lineLen));
          const typing = left > 0 && left < lineLen;
          left -= lineLen;
          let budget = visible;
          return (
            <div key={i} className="flex">
              <span className="mr-4 w-4 select-none text-right text-muted-foreground/50">{i + 1}</span>
              <span className="whitespace-pre">
                {line.map((tok, j) => {
                  const part = tok.text.slice(0, Math.max(0, budget));
                  budget -= tok.text.length;
                  return part ? (
                    <span key={j} className={tok.cls}>
                      {part}
                    </span>
                  ) : null;
                })}
                {typing && <span className="ml-px inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-primary" />}
              </span>
            </div>
          );
        })}
      </pre>
      <span className="sr-only">
        Leonardo: Full Stack Developer, React, Next.js, TypeScript, C#, .NET, GraphQL.
      </span>
    </div>
  );
};
