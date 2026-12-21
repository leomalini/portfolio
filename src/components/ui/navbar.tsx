"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { sections } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { ModeToggle } from "../mode-toggle";
import { LangSwitcher } from "../language-switcher";
import { Button } from "./button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

export const Header = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 border-b",
        scrolled
          ? "bg-background/75 backdrop-blur-lg border-border"
          : "bg-transparent border-transparent"
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {t("nav_skip")}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link
          href="#top"
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-foreground text-background font-mono text-xs">
            LC
          </span>
          <span className="hidden sm:inline">Leonardo Coradini</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {sections.map(({ id, key }) => (
            <Link
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm transition-colors",
                active === id
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <LangSwitcher />
          <ModeToggle />
          <Button asChild size="sm" className="ml-2 hidden lg:inline-flex rounded-full">
            <Link href="#contact">{t("hero_cta_contact")}</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden rounded-full"
                aria-label={t("nav_open_menu")}
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Menu
              </SheetTitle>
              <nav className="mt-8 grid gap-1" aria-label="Mobile">
                {sections.map(({ id, key }) => (
                  <SheetClose asChild key={id}>
                    <Link
                      href={`#${id}`}
                      className={cn(
                        "rounded-lg px-3 py-3 text-lg transition-colors hover:bg-accent",
                        active === id && "bg-accent"
                      )}
                    >
                      {t(key)}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
