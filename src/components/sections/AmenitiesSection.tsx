"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const AMENITY_GROUPS = [
  {
    title: "Tầng 4–5 — Khu Thư Giãn",
    icon: "🏊",
    items: [
      "Hồ bơi vô cực 1.000m² — view sông Hàn & cầu Rồng",
      "Hồ bơi trẻ em + khu vui chơi nước mini",
      "Phòng Gym – Yoga – Spa chuẩn quốc tế",
      "Khu BBQ & sân vườn nổi giữa không trung",
      "Sân thể thao đa năng (cầu lông, bóng rổ)",
    ],
  },
  {
    title: "Tầng 29 — Rooftop 360°",
    icon: "🌃",
    items: [
      "Sky Bar & nhà hàng panorama ngắm pháo hoa DIFF",
      "Vườn thiền & đường dạo bộ trên không",
      "Khu tổ chức sự kiện ngoài trời 500m²",
      "Golf 3D screen – khu vực giải trí cao cấp",
    ],
  },
  {
    title: "Tầng 1–3 — Khối Đế 5 Sao",
    icon: "🏨",
    items: [
      "Sảnh đón tiếp sang trọng + Lễ tân 24/7",
      "Nhà hàng Á–Âu + Coffee Lounge",
      "Phòng hội nghị & Business Center",
      "Trung tâm thương mại ngay khối đế",
    ],
  },
  {
    title: "Tiện Ích Thông Minh",
    icon: "🔒",
    items: [
      "An ninh 24/7 — Camera AI — Thẻ từ thang máy",
      "3 tầng hầm 20.000m² — đỗ xe thông minh",
      "Trạm sạc xe điện EV tích hợp",
      "Dịch vụ Concierge chuẩn khách sạn quốc tế",
    ],
  },
];

export default function AmenitiesSection() {
  return (
    <section id="tien-ich" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-ocean/20 blur-[100px] rounded-full" />

      <div className="section-container relative">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Tiện ích & phong cách sống</p>
            <h2 className="heading-section mb-4">
              30+ Tiện Ích —{" "}
              <span className="text-gold-gradient">Resort 5 Sao Thu Nhỏ</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[620px] mx-auto">
              &quot;Mở cửa là phố, bước ra là biển, lên cao là trời&quot; — The Legend mang cả Đà
              Nẵng thu nhỏ vào từng ngày sống.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-5">
          {AMENITY_GROUPS.map((group, gi) => (
            <ScrollReveal key={gi} index={gi}>
              <motion.div whileHover={{ y: -4 }} className="card-hover p-6 md:p-8 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{group.icon}</span>
                  <h3 className="text-gold-400 font-heading font-semibold text-lg">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {group.items.map((item, ii) => (
                    <li key={ii} className="flex items-start gap-3 text-sm text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
