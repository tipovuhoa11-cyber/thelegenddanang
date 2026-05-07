"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const SCENARIOS = [
  {
    icon: "🏖️",
    title: "Cho Thuê Ngắn Hạn",
    revenue: "30–40 triệu/tháng",
    roi: "ROI ~10–12%/năm",
    desc: "Airbnb / OTA mùa du lịch. Đà Nẵng đón 10+ triệu lượt khách/năm.",
    color: "from-gold-500/10 to-transparent",
  },
  {
    icon: "🏢",
    title: "Cho Thuê Dài Hạn",
    revenue: "15–20 triệu/tháng",
    roi: "ROI ~8%/năm",
    desc: "Expat, chuyên gia nước ngoài, doanh nhân. Thu nhập ổn định.",
    color: "from-ocean/20 to-transparent",
  },
  {
    icon: "📈",
    title: "Tăng Giá Vốn",
    revenue: "+12–18%/năm",
    roi: "Dựa trên dữ liệu 2025–2026",
    desc: "Xu hướng tăng giá ven sông Hàn. Quỹ đất trung tâm ngày càng khan hiếm.",
    color: "from-success/10 to-transparent",
  },
];

export default function InvestmentSection() {
  return (
    <section className="section-padding bg-bg-secondary relative">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Bài toán đầu tư</p>
            <h2 className="heading-section mb-4">
              Sinh Lời Kép —{" "}
              <span className="text-gold-gradient">Dòng Tiền + Tăng Vốn</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[600px] mx-auto">
              Với vị trí du lịch chiến lược và lượng khách quốc tế tăng trưởng mạnh, The Legend mở ra
              3 kịch bản sinh lời hấp dẫn.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {SCENARIOS.map((s, i) => (
            <ScrollReveal key={i} index={i}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`card-hover p-6 md:p-8 h-full bg-gradient-to-b ${s.color}`}
              >
                <span className="text-4xl block mb-4">{s.icon}</span>
                <h3 className="text-text-primary font-heading font-semibold text-lg mb-2">
                  {s.title}
                </h3>
                <p className="text-gold-400 font-heading text-2xl font-bold mb-1">{s.revenue}</p>
                <p className="text-gold-200 text-xs font-medium mb-4">{s.roi}</p>
                <p className="text-text-secondary text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Financing summary */}
        <ScrollReveal>
          <div className="card p-6 md:p-8">
            <h3 className="heading-sub text-center mb-6">
              Chính Sách <span className="text-gold-gradient">Tài Chính</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { value: "50 triệu", label: "Đặt cọc giữ chỗ" },
                { value: "70%", label: "Hỗ trợ vay" },
                { value: "0%", label: "Lãi suất 24 tháng" },
                { value: "10%", label: "Chiết khấu tối đa" },
              ].map((item, i) => (
                <div key={i} className="p-4">
                  <p className="text-gold-400 font-heading text-2xl font-bold">{item.value}</p>
                  <p className="text-text-muted text-xs mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Disclaimer */}
        <ScrollReveal>
          <p className="text-text-muted text-xs text-center mt-6 max-w-[600px] mx-auto leading-relaxed">
            * Các số liệu về lợi suất cho thuê và tăng giá mang tính ước tính dựa trên dữ liệu thị
            trường 2025–2026 và không phải cam kết từ chủ đầu tư.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
