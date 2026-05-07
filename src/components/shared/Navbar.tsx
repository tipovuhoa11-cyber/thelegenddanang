"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Vị Trí", href: "#vi-tri" },
  { label: "Tổng Quan", href: "#tong-quan" },
  { label: "Tiện Ích", href: "#tien-ich" },
  { label: "Pháp Lý", href: "#phap-ly" },
  { label: "Tiến Độ", href: "#tien-do" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg-primary/90 backdrop-blur-xl border-b border-gold-500/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] flex items-center justify-between px-5 md:px-8 h-[72px]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full border-2 border-gold-500 flex items-center justify-center group-hover:bg-gold-500/10 transition-colors">
            <span className="text-gold-500 font-heading font-bold text-sm">TL</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gold-400 font-heading font-bold text-[15px] leading-tight tracking-wide">
              THE LEGEND
            </span>
            <span className="text-text-muted text-[10px] font-body tracking-[0.2em] uppercase">
              Đà Nẵng
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-text-secondary text-[13px] font-medium tracking-wide uppercase
                         hover:text-gold-400 transition-colors duration-300 relative
                         after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px]
                         after:bg-gold-500 after:transition-all after:duration-300
                         hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:0356158899"
            className="text-text-secondary text-sm hover:text-gold-400 transition-colors"
          >
            0356 158 899
          </a>
          <a href="#lien-he" className="btn-primary text-[13px] px-5 py-2.5">
            Nhận Bảng Giá
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-[2px] bg-gold-400 transition-transform duration-300 ${
              mobileOpen ? "rotate-45 translate-y-[5px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-gold-400 transition-opacity duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-gold-400 transition-transform duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-bg-primary/95 backdrop-blur-xl border-t border-gold-500/10 overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-text-secondary text-sm font-medium py-2 hover:text-gold-400 transition-colors
                             border-b border-white/5 last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <a href="#lien-he" className="btn-primary text-center mt-2" onClick={() => setMobileOpen(false)}>
                Nhận Bảng Giá
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
