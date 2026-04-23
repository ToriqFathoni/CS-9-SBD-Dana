"use client";

import { useEffect, useState } from "react";
import {
  Navbar,
  MobileMenu,
  HeroSection,
  MerchantMarquee,
  FeaturesSection,
  SecuritySection,
  Footer,
} from "@/app/components";
import { useRevealAnimation } from "@/app/hooks/useRevealAnimation";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Initialize reveal animation on mount
  useRevealAnimation();

  // Handle body overflow when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Navbar onMenuToggle={() => setMenuOpen(true)} />
      <MobileMenu isOpen={menuOpen} onClose={closeMenu} />

      <main className="overflow-hidden">
        <HeroSection />
        <MerchantMarquee />
        <FeaturesSection />
        <SecuritySection />
      </main>

      <Footer />
    </>
  );
}
