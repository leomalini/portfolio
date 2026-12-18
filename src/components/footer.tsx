"use client";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { site } from "@/lib/site";
import { socialLinks } from "@/components/sections/hero";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-semibold tracking-tight">{site.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("footer_tagline")}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Icon className="size-[18px]" />
            </a>
          ))}
          <a
            href="#top"
            className="ml-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowUp className="size-4" />
            {t("footer_back_top")}
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 md:px-8 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.name}. {t("footer_rights")}
      </div>
    </footer>
  );
}
