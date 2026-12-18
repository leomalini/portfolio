"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function LangSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <Button
      onClick={() => setLanguage(language === "pt" ? "en" : "pt")}
      variant="ghost"
      size="sm"
      className="rounded-full font-mono text-xs uppercase"
      aria-label={t("nav_toggle_language")}
      title={t("nav_toggle_language")}
    >
      <span className={language === "pt" ? "text-foreground" : "text-muted-foreground"}>
        PT
      </span>
      <span className="text-muted-foreground/50">/</span>
      <span className={language === "en" ? "text-foreground" : "text-muted-foreground"}>
        EN
      </span>
    </Button>
  );
}
