"use client";

import ScrollReveal from "../shared/ScrollReveal";

const MILESTONES = [
  {
    date: "Q1/2025",
    title: "Khởi Công & GPXD Phần Ngầm",
    desc: "Cấp phép xây dựng 14/02/2025. Triển khai thi công Semi Top-Down.",
    status: "done",
  },
  {
    date: "Q2/2025",
    title: "Thi Công Phần Hầm B3",
    desc: "Đào và thi công sàn tầng hầm B3 bằng phương pháp Semi Top-Down.",
    status: "done",
  },
  {
    date: "Q4/2025",
    title: "Hoàn Thành Hầm B2 – B1",
    desc: "Dầm – sàn – cột – vách hầm B2 hoàn thành. Tiếp tục thi công B1.",
    status: "done",
  },
  {
    date: "T04/2026",
    title: "Hoàn Thành 100% Phần Hầm",
    desc: "Hoàn thành toàn bộ B1, B2, B3. Đủ điều kiện ký HĐ mua bán. Bắt đầu thi công phần thân.",
    status: "current",
  },
  {
    date: "Q4/2027",
    title: "Hoàn Thành Phần Thô",
    desc: "Cất nóc tòa tháp. Lắp đặt MEP và hoàn thiện bên ngoài.",
    status: "upcoming",
  },
  {
    date: "Q1/2028",
    title: "Bàn Giao Toàn Bộ",
    desc: "Bàn giao căn hộ hoàn thiện cho cư dân. Khách sạn Accor vận hành.",
    status: "upcoming",
  },
];

export default function ProgressSection() {
  return (
    <section id="tien-do" className="section-padding bg-bg-primary relative">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Tiến độ thi công</p>
            <h2 className="heading-section mb-4">
              Semi Top-Down —{" "}
              <span className="text-gold-gradient">Công Nghệ Hiện Đại</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[620px] mx-auto">
              Phương pháp thi công tiên tiến cho phép xây phần hầm đồng thời với phần thân — tiết
              kiệm thời gian và đảm bảo ổn định kết cấu.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent" />

          <div className="space-y-8">
            {MILESTONES.map((ms, i) => (
              <ScrollReveal key={i} index={i}>
                <div
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        ms.status === "current"
                          ? "border-gold-500 bg-gold-500 shadow-glow"
                          : ms.status === "done"
                          ? "border-success bg-success"
                          : "border-text-muted bg-bg-primary"
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-14 md:ml-0 md:w-[calc(50%-32px)] ${
                      i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <div
                      className={`card p-5 ${
                        ms.status === "current" ? "border-gold-500/30 shadow-glow" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded ${
                            ms.status === "current"
                              ? "bg-gold-500/20 text-gold-400"
                              : ms.status === "done"
                              ? "bg-success/20 text-green-400"
                              : "bg-white/5 text-text-muted"
                          }`}
                        >
                          {ms.date}
                        </span>
                        {ms.status === "current" && (
                          <span className="badge-gold text-[10px] px-2 py-0.5">
                            Hiện tại
                          </span>
                        )}
                      </div>
                      <h4 className="text-text-primary font-semibold text-sm mb-1">{ms.title}</h4>
                      <p className="text-text-secondary text-xs leading-relaxed">{ms.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
