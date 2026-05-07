"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const SPECS = [
  { icon: "🏗️", value: "2", unit: "Tòa Tháp", desc: "29 tầng nổi + 3 tầng hầm" },
  { icon: "🏠", value: "~800", unit: "Căn Hộ", desc: "Studio → Penthouse" },
  { icon: "🏨", value: "444", unit: "Phòng KS", desc: "Khách sạn 5 sao Accor" },
  { icon: "📐", value: "11.487", unit: "m²", desc: "Tổng diện tích đất" },
  { icon: "🌿", value: "45%", unit: "Mật Độ XD", desc: "Ưu tiên không gian xanh" },
  { icon: "🅿️", value: "20.000+", unit: "m² Hầm", desc: "3 tầng · Sạc xe điện" },
];

const PARTNERS = [
  { name: "VIPICO", role: "Chủ đầu tư" },
  { name: "ROX Signature", role: "Đơn vị phát triển" },
  { name: "CENTRAL", role: "Tổng thầu xây dựng" },
  { name: "HBA Singapore", role: "Thiết kế kiến trúc" },
  { name: "NDA (Pháp)", role: "Thiết kế cảnh quan" },
  { name: "Boydens (Bỉ)", role: "Kỹ thuật MEP" },
  { name: "Accor", role: "Vận hành khách sạn" },
  { name: "Ardor Green", role: "Tư vấn công trình xanh" },
];

export default function OverviewSection() {
  return (
    <section id="tong-quan" className="section-padding bg-bg-secondary relative">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Tổng quan dự án</p>
            <h2 className="heading-section mb-4">
              Quy Mô Tầm Cỡ —{" "}
              <span className="text-gold-gradient">Định Vị Phân Khúc Hạng Sang</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[600px] mx-auto">
              Tổ hợp căn hộ – khách sạn 5 sao – trung tâm thương mại được thiết kế theo hình chữ S
              tinh tế, tối ưu thông gió chéo và tầm nhìn panorama.
            </p>
          </div>
        </ScrollReveal>

        {/* Specs grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-14">
          {SPECS.map((spec, i) => (
            <ScrollReveal key={i} index={i}>
              <motion.div whileHover={{ y: -4 }} className="stat-card p-6">
                <span className="text-3xl mb-3 block">{spec.icon}</span>
                <p className="text-gold-400 font-heading text-3xl md:text-4xl font-bold">
                  {spec.value}
                </p>
                <p className="text-text-primary font-semibold text-sm mt-1">{spec.unit}</p>
                <p className="text-text-muted text-xs mt-1">{spec.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Partners */}
        <ScrollReveal>
          <div className="card p-6 md:p-8">
            <h3 className="heading-sub text-center mb-8">
              Đội Ngũ <span className="text-gold-gradient">Quốc Tế</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PARTNERS.map((p, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  className="text-center p-4 rounded-xl border border-white/5 hover:border-gold-500/20 transition-colors"
                >
                  <p className="text-text-primary font-semibold text-sm">{p.name}</p>
                  <p className="text-text-muted text-xs mt-1">{p.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
