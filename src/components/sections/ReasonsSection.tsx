"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const REASONS = [
  {
    number: "01",
    title: "Vị Trí Zero-To-One",
    desc: "4 mặt tiền tại lõi Sơn Trà, 100m tới Cầu Rồng, view 270° sông Hàn — quỹ đất không thể tái lập.",
    highlight: "4 mặt tiền · 100m Cầu Rồng",
  },
  {
    number: "02",
    title: "Đội Ngũ Quốc Tế 5 Sao",
    desc: "Kiến trúc HBA Singapore, cảnh quan NDA Pháp, MEP Boydens Bỉ, vận hành Accor — chuẩn quốc tế từ thiết kế đến vận hành.",
    highlight: "HBA · NDA · Boydens · Accor",
  },
  {
    number: "03",
    title: "Pháp Lý Đầy Đủ & Minh Bạch",
    desc: "GPXD · Chấp thuận huy động vốn · Hợp đồng mua bán số 1818/SXD-QLN từ Sở XD Đà Nẵng. Sổ hồng lâu dài.",
    highlight: "HĐ mua bán 1818/SXD-QLN",
  },
  {
    number: "04",
    title: "Sinh Lời Kép — Cho Thuê + Tăng Vốn",
    desc: "Lợi suất cho thuê 8–12%/năm, tăng giá trung bình 12–18%/năm theo xu hướng ven sông Hàn.",
    highlight: "ROI 8–12% · Tăng giá 12–18%",
  },
  {
    number: "05",
    title: "Tài Chính Linh Hoạt",
    desc: "Vay tối đa 70%, ân hạn lãi 0% trong 24 tháng, chiết khấu tới 10%. Bảo lãnh MSB.",
    highlight: "Vay 70% · 0% lãi 24 tháng",
  },
];

export default function ReasonsSection() {
  return (
    <section className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-500/[0.03] blur-[120px] rounded-full" />

      <div className="section-container relative">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Lý do đầu tư</p>
            <h2 className="heading-section mb-4">
              5 Lý Do Chọn{" "}
              <span className="text-gold-gradient">The Legend Danang</span>
            </h2>
            <div className="gold-line-center" />
          </div>
        </ScrollReveal>

        <div className="space-y-5">
          {REASONS.map((reason, i) => (
            <ScrollReveal key={i} index={i}>
              <motion.div
                whileHover={{ x: 6 }}
                className="card-hover p-6 md:p-8 flex gap-5 md:gap-8 items-start group"
              >
                {/* Number */}
                <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-gold-500/30 flex items-center justify-center group-hover:border-gold-500/60 group-hover:bg-gold-500/5 transition-all">
                  <span className="text-gold-400 font-heading text-lg md:text-xl font-bold">
                    {reason.number}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-text-primary font-heading font-semibold text-lg md:text-xl mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-3">
                    {reason.desc}
                  </p>
                  <span className="inline-block text-gold-400 text-xs font-medium bg-gold-500/8 px-3 py-1 rounded-full">
                    {reason.highlight}
                  </span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal index={5}>
          <div className="text-center mt-10">
            <a href="#lien-he" className="btn-primary">
              Nhận Tài Liệu Chi Tiết
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
