"use client";

import { ArrowUpRight, ChevronDown, Download, Menu } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { CtaButton } from "@/components/ui/cta-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { PalettePicker, PaletteSwatches } from "@/components/ui/palette-picker";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { site } from "@/data/site";
import { useT } from "@/i18n/dictionary";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type NavItem = (typeof site.navItems)[number];
type NavGroup = Extract<NavItem, { children: unknown }>;
type NavChild = NavGroup["children"][number];

function isGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

/** Résout l'ancre réelle d'un lien : `sectionId` si fourni, sinon son `id`. */
function sectionIdOf(item: { id: string; sectionId?: string }) {
  return item.sectionId ?? item.id;
}

/** Aplati les groupes pour obtenir la liste des ancres à observer au scroll. */
function flattenSectionIds(items: readonly NavItem[]) {
  return items.flatMap((item) =>
    isGroup(item) ? item.children.map(sectionIdOf) : [sectionIdOf(item)],
  );
}

/** L'accueil est accessible via le logo : on ne le répète pas dans la pilule. */
const desktopItems = site.navItems.filter((item) => item.id !== "accueil");

const pillBase =
  "relative flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors";

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-active"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.08] ring-1 ring-foreground/10"
    />
  );
}

export function Navbar() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(site.navItems[0].id);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = flattenSectionIds(site.navItems)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    for (const el of sections) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isGroupActive = (item: NavGroup) =>
    item.children.some((child) => sectionIdOf(child) === active);

  return (
    <>
      {/* Barre de progression de lecture */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary"
      />

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6"
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pr-2 pl-2 transition-all duration-500",
            scrolled
              ? "bg-background/80 shadow-[0_8px_24px_-16px_rgb(0_0_0/0.3)] ring-1 ring-foreground/10 backdrop-blur-xl"
              : "bg-transparent ring-1 ring-transparent",
          )}
        >
          <button
            type="button"
            onClick={() => scrollToSection(site.navItems[0].id)}
            className="group flex items-center gap-2.5 rounded-full pr-3"
          >
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-foreground/10 transition-transform duration-500 group-hover:rotate-[-8deg]">
              <Image
                src={site.logo}
                alt={site.shortName}
                fill
                className="object-contain p-0.5"
                sizes="36px"
              />
            </span>
            <span className="hidden font-heading text-sm font-semibold tracking-tight sm:block">
              {site.shortName}
            </span>
          </button>

          <nav className="hidden items-center rounded-full bg-foreground/[0.03] p-1 ring-1 ring-foreground/8 lg:flex">
            {desktopItems.map((item) =>
              isGroup(item) ? (
                <DropdownMenu key={item.id}>
                  <DropdownMenuTrigger
                    render={
                      <button
                        type="button"
                        className={cn(
                          pillBase,
                          "group isolate",
                          isGroupActive(item)
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      />
                    }
                  >
                    {isGroupActive(item) && <ActivePill />}
                    {t.nav[item.id]}
                    <ChevronDown className="size-3.5 transition-transform group-data-popup-open:rotate-180" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="min-w-40">
                    {item.children.map((child: NavChild) => (
                      <DropdownMenuItem
                        key={child.id}
                        onClick={() => scrollToSection(sectionIdOf(child))}
                        className={cn(
                          active === sectionIdOf(child) && "text-primary",
                        )}
                      >
                        {t.nav[child.id]}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    pillBase,
                    "isolate",
                    active === item.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active === item.id && <ActivePill />}
                  {t.nav[item.id]}
                </button>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1">
            <span className="hidden sm:contents">
              <PalettePicker />
            </span>
            <LanguageToggle />
            <ThemeToggle />
            <CtaButton
              size="sm"
              className="ml-1 hidden lg:inline-flex"
              onClick={() => scrollToSection("contact")}
            >
              {t.nav.letsTalk}
              <ArrowUpRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </CtaButton>

            <Sheet>
              <SheetTrigger
                render={
                  <CtaButton
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    aria-label={t.nav.openMenu}
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-background/95 backdrop-blur-xl"
              >
                <SheetHeader>
                  <SheetTitle className="font-heading">
                    {site.shortName}
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-4">
                  {site.navItems.map((item, i) =>
                    isGroup(item) ? (
                      <div key={item.id} className="flex flex-col gap-1">
                        <span className="px-3 pt-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                          {t.nav[item.id]}
                        </span>
                        {item.children.map((child: NavChild) => (
                          <SheetClose
                            key={child.id}
                            render={
                              <button
                                type="button"
                                onClick={() =>
                                  scrollToSection(sectionIdOf(child))
                                }
                                className={cn(
                                  "rounded-xl py-2.5 pr-3 pl-6 text-left text-base font-medium transition-colors",
                                  active === sectionIdOf(child)
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                )}
                              />
                            }
                          >
                            {t.nav[child.id]}
                          </SheetClose>
                        ))}
                      </div>
                    ) : (
                      <SheetClose
                        key={item.id}
                        render={
                          <button
                            type="button"
                            onClick={() => scrollToSection(item.id)}
                            className={cn(
                              "flex items-baseline gap-3 rounded-xl px-3 py-2.5 text-left text-base font-medium transition-colors",
                              active === item.id
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            )}
                          />
                        }
                      >
                        <span className="font-mono text-[11px] text-primary/70">
                          {String(i).padStart(2, "0")}
                        </span>
                        {t.nav[item.id]}
                      </SheetClose>
                    ),
                  )}
                </nav>
                <div className="mt-auto flex flex-col gap-2 px-4 pb-6">
                  <div className="mb-4 sm:hidden">
                    <PaletteSwatches />
                  </div>
                  <CtaButton
                    className="w-full"
                    onClick={() => scrollToSection("contact")}
                  >
                    {t.nav.letsTalk}
                    <ArrowUpRight />
                  </CtaButton>
                  <CtaButton
                    variant="glass"
                    className="w-full"
                    nativeButton={false}
                    render={<a href={site.cvUrl} download={site.cvFilename} />}
                  >
                    <Download />
                    {t.nav.downloadCv}
                  </CtaButton>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </>
  );
}
