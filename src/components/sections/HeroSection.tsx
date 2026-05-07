"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[image:var(--grad-hero)]" />

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-gold-500/[0.04] blur-[120px] animate-float" />
      <div
        className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-ocean/30 blur-[100px] animate-float"
        style={{ animationDelay: "3s" }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 text-center py-32">
        <ScrollReveal index={0}>
          <div className="badge-gold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            Lô A20 · Võ Văn Kiệt · Sơn Trà · Đà Nẵng
          </div>
        </ScrollReveal>

        <ScrollReveal index={1}>
          <h1 className="font-heading text-hero-mobile md:text-hero-desktop font-bold max-w-[900px] mx-auto mb-6">
            Tài Sản Lõi Sông Hàn —{" "}
            <span className="text-gold-gradient">Một Vị Trí Không Thể Sao Chép</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal index={2}>
          <p className="text-text-secondary text-base md:text-lg max-w-[680px] mx-auto leading-relaxed mb-10">
            Tọa lạc tại tứ giác vàng Võ Văn Kiệt — ngay chân cầu Rồng, ôm trọn 270° sông Hàn —
            The Legend là tổ hợp căn hộ + khách sạn 5 sao + TTTM duy nhất tại vị trí không thể tái
            lập này.
          </p>
        </ScrollReveal>

        <ScrollReveal index={3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#lien-he" className="btn-primary text-base px-8 py-4">
              Nhận Bảng Giá &amp; Chính Sách
            </a>
            <a href="#vi-tri" className="btn-secondary text-base px-8 py-4">
              Xem Vị Trí
            </a>
          </div>
        </ScrollReveal>

        {/* Stats bar */}
        <ScrollReveal index={4}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-[800px] mx-auto">
            {[
              { value: "2", label: "Tòa Tháp", sub: "29 tầng" },
              { value: "800+", label: "Căn Hộ", sub: "Studio → Penthouse" },
              { value: "270°", label: "View", sub: "Sông Hàn" },
              { value: "100m", label: "Tới Cầu Rồng", sub: "30 giây" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="stat-card"
              >
                <p className="text-gold-400 font-heading text-2xl md:text-3xl font-bold">
                  {stat.value}
                </p>
                <p className="text-text-primary text-sm font-medium mt-1">{stat.label}</p>
                <p className="text-text-muted text-xs mt-0.5">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent" />
    </section>
  );
}
