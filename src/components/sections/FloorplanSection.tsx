"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const FLOOR_TYPES = [
  {
    id: "1pn",
    label: "1 Phòng Ngủ",
    area: "40 – 59 m²",
    price: "Từ 4,6 tỷ",
    target: "Đầu tư cho thuê · Chuyên gia trẻ",
    features: ["Ban công view sông", "Bếp mở liền phòng khách", "Phòng tắm kính"],
    highlight: "Phổ biến nhất cho đầu tư Airbnb",
    image: "/images/floorplans/1pn.webp",
  },
  {
    id: "2pn",
    label: "2 Phòng Ngủ",
    area: "72 – 83 m²",
    price: "Từ 7,3 tỷ",
    target: "Gia đình trẻ · Cho thuê cao cấp",
    features: ["2 ban công", "Phòng khách rộng", "2 phòng tắm riêng biệt"],
    highlight: "Cho thuê 30–60 triệu/tháng",
    image: "/images/floorplans/2pn.webp",
  },
  {
    id: "3pn",
    label: "3 Phòng Ngủ",
    area: "110 – 114 m²",
    price: "Từ 12,7 tỷ",
    target: "Gia đình lớn · An cư dài hạn",
    features: ["Master suite view sông Hàn", "Phòng khách + bếp mở", "3 phòng tắm"],
    highlight: "100% view 270° sông Hàn",
    image: "/images/floorplans/3pn.webp",
  },
  {
    id: "penthouse",
    label: "Penthouse / Duplex",
    area: "200 – 500+ m²",
    price: "Liên hệ",
    target: "Giới thượng lưu · Sưu tầm tài sản",
    features: ["Sân vườn riêng", "Hồ bơi tư nhân", "Thang máy riêng"],
    highlight: "Giới hạn số lượng",
    image: "/images/floorplans/penthouse.webp",
  },
];

export default function FloorplanSection() {
  const [active, setActive] = useState("1pn");
  const current = FLOOR_TYPES.find((t) => t.id === active)!;

  return (
    <section className="section-padding bg-bg-secondary relative">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="badge-gold mb-4">Sản phẩm</p>
            <h2 className="heading-section mb-4">
              Đa Dạng Lựa Chọn —{" "}
              <span className="text-gold-gradient">Phù Hợp Mọi Nhu Cầu</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[600px] mx-auto">
              Từ Studio cho đầu tư đến Penthouse cho sưu tầm — mỗi căn hộ đều sở hữu view sông Hàn
              và thiết kế thông gió chéo tự nhiên.
            </p>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal index={1}>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {FLOOR_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => setActive(type.id)}
                className={`px-5 py-2.5 rounded-btn text-sm font-medium transition-all duration-300 ${
                  active === type.id
                    ? "bg-gold-500 text-bg-primary"
                    : "bg-bg-card text-text-secondary border border-white/5 hover:border-gold-500/30 hover:text-gold-400"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="card p-6 md:p-10"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left: Floor plan image — white bg for floorplan clarity */}
              <div className="relative rounded-xl overflow-hidden border border-gold-500/20
                              bg-white min-h-[280px] md:min-h-[360px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id + "-img"}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="w-full h-full absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt={`Mặt bằng ${current.label} — The Legend Danang`}
                      fill
                      className="object-contain p-6"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={current.id === "1pn"}
                    />
                  </motion.div>
                </AnimatePresence>
                {/* Gold watermark label */}
                <span className="absolute bottom-3 right-3 text-[11px] font-medium
                                 text-gold-500/60 bg-white/80 px-2 py-0.5 rounded">
                  {current.area}
                </span>
              </div>

              {/* Right: Details */}
              <div className="flex flex-col justify-center">
                <h3 className="heading-sub mb-2">{current.label}</h3>
                <p className="text-gold-400 font-heading text-2xl font-bold mb-1">
                  {current.price}
                </p>
                <p className="text-text-secondary text-sm mb-6">{current.target}</p>

                <div className="space-y-3 mb-6">
                  {current.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                      </span>
                      <span className="text-text-primary text-sm">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-gold-500/8 rounded-lg p-4 border border-gold-500/15 mb-6">
                  <p className="text-gold-400 text-sm font-medium">✨ {current.highlight}</p>
                </div>

                <a href="#lien-he" className="btn-primary self-start">
                  Nhận Mặt Bằng Chi Tiết
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
