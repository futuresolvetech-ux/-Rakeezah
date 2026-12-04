"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, User, LogIn, LogOut } from "lucide-react";
import { RakeezahLogo } from "@/components/brand/RakeezahLogo";
import { BorderBeamSvg } from "@/components/ui/BorderBeamSvg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { lang, dir, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin, signOut } = useAuth();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "/", label: t.nav.home, exact: true },
    { href: "/services", label: t.nav.services, exact: false },
    { href: "/portfolio", label: t.nav.portfolio, exact: false },
    { href: "/tickets", label: lang === "ar" ? "طلباتي" : "My Tickets", exact: false },
    { href: "/contact", label: t.nav.contact, exact: false },
  ];

  const closeMobile = () => setOpenForPath(null);

  const handleHomeLinkClick = () => {
    closeMobile();
    if (pathname === "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };
  const themeLabel =
    theme === "dark"
      ? lang === "ar"
        ? "تفعيل الوضع الفاتح"
        : "Switch to Light Mode"
      : lang === "ar"
      ? "تفعيل الوضع الداكن"
      : "Switch to Dark Mode";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 w-full transition-all duration-500",
          scrolled
            ? "h-16 sm:h-20 bg-white/85 dark:bg-[#09090B]/82 backdrop-blur-xl border-b border-zinc-950/[0.08] dark:border-white/[0.06] shadow-[0_8px_30px_-14px_rgba(9,9,11,0.12)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)]"
            : "h-20 sm:h-24 bg-transparent border-b border-transparent"
        )}
      >
        <nav
          aria-label={t.nav.menuLabel}
          className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={handleHomeLinkClick}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/50 rounded-lg"
            aria-label={t.meta.siteName}
          >
            <RakeezahLogo lang={lang} variant="full" tone={theme} />
          </Link>

          {/* Desktop Open Horizontal Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = link.exact
                ? pathname === "/"
                : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={link.href === "/" ? handleHomeLinkClick : undefined}
                  className={cn(
                    "relative pb-1 text-sm transition-all duration-200",
                    isActive
                      ? "text-[#059669] dark:text-[#10B981] font-bold border-b-2 border-[#059669] dark:border-[#10B981]"
                      : "text-zinc-600 hover:text-[#09090B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] font-medium border-b-2 border-transparent"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right/End Controls: Theme Toggle + AR/EN Switcher + Glow CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-950/10 bg-white/85 text-zinc-700 backdrop-blur-md transition-all hover:border-[#10B981]/50 hover:text-[#059669] dark:border-white/[0.08] dark:bg-[#111114]/80 dark:text-[#CBD5E1] dark:hover:border-[#10B981]/45 dark:hover:text-[#10B981] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>

            {/* Compact AR / EN Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-xl border border-zinc-950/10 bg-white/85 p-0.5 font-mono text-[11px] sm:text-xs backdrop-blur-md dark:border-white/[0.08] dark:bg-[#111114]/80"
            >
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={cn(
                  "px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg transition-all cursor-pointer",
                  lang === "ar"
                    ? "bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] font-semibold"
                    : "text-zinc-500 hover:text-zinc-950 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                )}
              >
                AR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={cn(
                  "px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg transition-all cursor-pointer",
                  lang === "en"
                    ? "bg-[#10B981]/15 text-[#047857] dark:text-[#10B981] font-semibold"
                    : "text-zinc-500 hover:text-zinc-950 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                )}
              >
                EN
              </button>
            </div>

            {/* Clean Login / Account Icon Control (No public Admin exposure) */}
            {user ? (
              <div className="inline-flex items-center gap-1.5">
                <Link
                  href={isAdmin ? "/admin" : "/tickets"}
                  title={user.name}
                  aria-label={user.name}
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 text-xs font-semibold text-[#047857] transition-colors hover:bg-[#10B981]/18 dark:text-[#10B981]"
                >
                  <User className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="hidden sm:inline max-w-[84px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => signOut()}
                  title={lang === "ar" ? "تسجيل الخروج" : "Sign Out"}
                  aria-label={lang === "ar" ? "تسجيل الخروج" : "Sign Out"}
                  className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-950/10 bg-white/85 text-zinc-600 backdrop-blur-md transition-colors hover:border-red-500/40 hover:text-red-500 dark:border-white/[0.08] dark:bg-[#111114]/80 dark:text-[#94A3B8] dark:hover:text-red-400 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                title={lang === "ar" ? "تسجيل الدخول" : "Sign In"}
                aria-label={lang === "ar" ? "تسجيل الدخول" : "Sign In"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-950/10 bg-white/85 text-zinc-700 backdrop-blur-md transition-all hover:border-[#10B981]/50 hover:text-[#059669] dark:border-white/[0.08] dark:bg-[#111114]/80 dark:text-[#CBD5E1] dark:hover:border-[#10B981]/45 dark:hover:text-[#10B981]"
              >
                <LogIn className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            )}

            {/* Animated Perimeter Glow CTA Button (Desktop only) */}
            <div className="hidden lg:block">
              <Link
                href="/contact"
                className="btn-emerald-glow px-5 py-2.5 text-sm font-bold"
              >
                <span>{t.nav.cta}</span>
                <BorderBeamSvg rx={11} />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-label={t.nav.menuLabel}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-950/10 bg-white/85 text-zinc-900 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F8FAFC] transition-colors hover:border-[#10B981]/40 hover:text-[#10B981]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Slide-In Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 h-[100dvh] bg-[#FAFAFA]/96 dark:bg-[#09090B]/95 backdrop-blur-xl md:hidden transition-transform duration-300 ease-out",
          mobileOpen
            ? "translate-x-0 pointer-events-auto"
            : dir === "rtl"
            ? "-translate-x-full pointer-events-none"
            : "translate-x-full pointer-events-none"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-full flex-col overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-10">
            <Link href="/" onClick={handleHomeLinkClick}>
              <RakeezahLogo lang={lang} variant="full" tone={theme} />
            </Link>
            <button
              type="button"
              onClick={closeMobile}
              aria-label="Close Menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-950/10 bg-white text-zinc-900 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-[#F8FAFC] hover:text-[#10B981]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-5 text-xl">
            {navLinks.map((link) => {
              const isActive = link.exact
                ? pathname === "/"
                : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={link.href === "/" ? handleHomeLinkClick : closeMobile}
                  className={cn(
                    "transition-colors",
                    isActive
                      ? "text-[#059669] dark:text-[#10B981] font-bold"
                      : "text-zinc-700 hover:text-[#059669] dark:text-[#CBD5E1] font-medium dark:hover:text-[#10B981]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Account / Auth Controls */}
          <div className="mt-8 border-t border-zinc-950/[0.08] dark:border-white/[0.08] pt-6 space-y-3">
            {user ? (
              <>
                <Link
                  href={isAdmin ? "/admin" : "/tickets"}
                  onClick={closeMobile}
                  className="flex items-center justify-between rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-3 text-sm font-semibold text-[#047857] dark:text-[#10B981]"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <User className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <span className="truncate">{user.name}</span>
                  </span>
                  <span className="font-mono text-[11px] shrink-0">
                    {isAdmin ? "ADMIN" : lang === "ar" ? "حسابي" : "ACCOUNT"}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeMobile();
                    void signOut();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-950/10 bg-white px-4 py-3 text-sm font-medium text-red-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-red-400 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.6} />
                  <span>{lang === "ar" ? "تسجيل الخروج" : "Sign Out"}</span>
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 rounded-xl border border-zinc-950/10 bg-white px-4 py-3 text-sm font-semibold text-zinc-800 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F8FAFC]"
              >
                <LogIn className="h-4 w-4 text-[#10B981]" strokeWidth={1.7} />
                <span>{lang === "ar" ? "تسجيل الدخول / حساب جديد" : "Sign In / Create Account"}</span>
              </Link>
            )}
          </div>

          <div className="mt-auto pt-8">
            <Link
              href="/contact"
              onClick={closeMobile}
              className="btn-emerald-glow w-full py-4 text-base font-bold text-center"
            >
              <span>{t.nav.cta}</span>
              <BorderBeamSvg rx={11} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
