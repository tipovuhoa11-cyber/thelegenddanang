"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const CONNECTIONS = [
  { icon: "🐉", name: "Cầu Rồng", distance: "100m", time: "30 giây" },
  { icon: "🏖️", name: "Biển Mỹ Khê", distance: "1 km", time: "3 phút" },
  { icon: "🏬", name: "Vincom Plaza", distance: "500m", time: "2 phút" },
  { icon: "✈️", name: "Sân bay quốc tế", distance: "3 km", time: "10 phút" },
  { icon: "💕", name: "Cầu Tình Yêu", distance: "800m", time: "5 phút" },
  { icon: "🏥", name: "Bệnh viện Vinmec", distance: "2 km", time: "5 phút" },
];

const STREETS = [
  "Võ Văn Kiệt",
  "Ngô Quyền",
  "Mai Hắc Đế",
  "Lý Nam Đế",
];

export default function LocationSection() {
  return (
    <section id="vi-tri" className="section-padding bg-bg-primary relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-500/[0.03] blur-[100px] rounded-full" />

      <div className="section-container relative">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Vị trí chiến lược</p>
            <h2 className="heading-section mb-4">
              Tứ Giác Vàng —{" "}
              <span className="text-gold-gradient">Trung Tâm Kết Nối Duy Nhất</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[600px] mx-auto">
              4 mặt tiền đắt giá tại lõi Sơn Trà — vị trí &quot;cận giang – cận hải – cận
              thị&quot; hiếm có, không thể tái lập.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Streets */}
        <ScrollReveal index={1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            {STREETS.map((street, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="card text-center p-4"
              >
                <p className="text-gold-400 font-heading font-semibold text-lg">{street}</p>
                <p className="text-text-muted text-xs mt-1">Mặt tiền {i + 1}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        {/* Map embed */}
        <ScrollReveal index={2}>
          <div className="card overflow-hidden mb-10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.1023!2d108.2275!3d16.0615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDAzJzQxLjQiTiAxMDjCsDEzJzM5LjAiRQ!5e0!3m2!1svi!2s!4v1"
              className="w-full h-[300px] md:h-[400px] border-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vị trí The Legend Danang"
            />
          </div>
        </ScrollReveal>

        {/* Connections grid */}
        <ScrollReveal index={3}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CONNECTIONS.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -3 }}
                className="card-hover p-5 flex items-start gap-3"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-text-primary font-semibold text-sm">{item.name}</p>
                  <p className="text-gold-400 text-sm font-medium">{item.distance}</p>
                  <p className="text-text-muted text-xs">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
