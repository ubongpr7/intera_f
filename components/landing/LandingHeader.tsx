"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LogIn, Moon, Menu, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { setIsDarkMode } from "@/redux/state";
import { ServiceAwareLink } from "@/components/landing/ServiceAwareLink";

export function LandingHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const dispatch = useAppDispatch();
  const homepageLogoSrc = isDarkMode
    ? "/assets/img/logos/verticals/no-bg/INTERA-PRIMARY-LOGO-VERTICAL-WHITE-4.png"
    : "/assets/img/logos/verticals/no-bg/INTERA-PRIMARY-LOGO-VERTICAL-BLACK-3.png";

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && !mobileMenuRef.current?.contains(target) && !target.closest(".landing-menu-trigger")) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [isMobileMenuOpen]);

  const toggleLandingTheme = () => dispatch(setIsDarkMode(!isDarkMode));

  return (
    <header className="landing-header sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="relative block h-12 w-[172px] shrink-0 overflow-hidden sm:h-14 sm:w-[196px]">
            <Image src={homepageLogoSrc} alt="Intera Inventory logo" fill priority sizes="(min-width: 1024px) 196px, 172px" className="object-cover object-center" />
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/#capabilities" className="text-sm text-gray-600 md:text-base hover:text-gray-900">Capabilities</Link>
          <Link href="/#in-the-field" className="text-sm text-gray-600 md:text-base hover:text-gray-900">Operations</Link>
          <Link href="/#demo" className="text-sm text-gray-600 md:text-base hover:text-gray-900">Demo</Link>
          <Link href="/#agent-connect" className="text-sm text-gray-600 md:text-base hover:text-gray-900">AI connections</Link>
          <Link href="/#faq" className="text-sm text-gray-600 md:text-base hover:text-gray-900">FAQ</Link>
          <Link href="/blog" className="text-sm text-gray-600 md:text-base hover:text-gray-900">Blog</Link>
          <Link href="/contact" className="text-sm text-gray-600 md:text-base hover:text-gray-900">Contact</Link>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <button type="button" onClick={toggleLandingTheme} className="landing-theme-toggle" aria-label={`Switch to ${isDarkMode ? "light" : "dark"} theme`}>
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Button variant="secondary" asChild><ServiceAwareLink className="landing-nav-secondary" href="/accounts/signin"><LogIn className="h-4 w-4" />Sign in</ServiceAwareLink></Button>
          <Button asChild><ServiceAwareLink className="landing-nav-primary" href="/accounts">Get started <ArrowRight className="h-4 w-4" /></ServiceAwareLink></Button>
        </div>
        <button type="button" className="landing-menu-trigger inline-flex md:hidden" onClick={() => setIsMobileMenuOpen((currentValue) => !currentValue)} aria-label="Toggle menu" aria-expanded={isMobileMenuOpen} aria-controls="landing-mobile-menu">
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {isMobileMenuOpen ? (
          <div ref={mobileMenuRef} id="landing-mobile-menu" className="landing-mobile-menu md:hidden">
            <div className="landing-mobile-links">
              <Link href="/#capabilities" onClick={() => setIsMobileMenuOpen(false)}>Capabilities <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/#in-the-field" onClick={() => setIsMobileMenuOpen(false)}>Operations <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/#demo" onClick={() => setIsMobileMenuOpen(false)}>Demo <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/#agent-connect" onClick={() => setIsMobileMenuOpen(false)}>AI connections <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)}>Blog <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="landing-mobile-actions">
              <button type="button" onClick={toggleLandingTheme} className="landing-theme-toggle" aria-label={`Switch to ${isDarkMode ? "light" : "dark"} theme`}>
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <Button variant="ghost" asChild className="flex-1"><ServiceAwareLink className="landing-nav-secondary" href="/accounts/signin" onClick={() => setIsMobileMenuOpen(false)}><LogIn className="h-4 w-4" />Sign in</ServiceAwareLink></Button>
              <Button asChild className="flex-1"><ServiceAwareLink className="landing-nav-primary" href="/accounts" onClick={() => setIsMobileMenuOpen(false)}>Get started <ArrowRight className="h-4 w-4" /></ServiceAwareLink></Button>
            </div>
          </div>
      ) : null}
    </header>
  );
}
