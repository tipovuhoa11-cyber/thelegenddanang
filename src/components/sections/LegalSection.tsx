"use client";

import ScrollReveal from "../shared/ScrollReveal";

const LEGAL_ITEMS = [
  {
    status: "✅",
    title: "Quy hoạch chi tiết 1/500",
    detail: "QĐ số 2941/QĐ-UBND ngày 24/5/2024",
    ok: true,
  },
  {
    status: "✅",
    title: "Giấy chứng nhận quyền sử dụng đất",
    detail: "Sổ đỏ tổng CV 075200 — cấp ngày 25/9/2020",
    ok: true,
  },
  {
    status: "✅",
    title: "Giấy phép xây dựng",
    detail: "Số 07/GPXD — cấp ngày 14/02/2025",
    ok: true,
  },
  {
    status: "✅",
    title: "Chấp thuận huy động vốn",
    detail: "Sở Xây dựng TP. Đà Nẵng, ngày 21/03/2025 — 1.764 tỷ / 2.352 tỷ tổng đầu tư",
    ok: true,
  },
  {
    status: "✅",
    title: "Hợp đồng mua bán căn hộ",
    detail: "Công văn số 1818/SXD-QLN — Sở Xây dựng Đà Nẵng",
    ok: true,
  },
  {
    status: "ℹ️",
    title: "Sổ đỏ tổng — Đang thế chấp tại MSB",
    detail:
      "Theo quy định, chủ đầu tư sẽ giải chấp từng căn trước khi ký hợp đồng mua bán chính thức với khách hàng.",
    ok: false,
  },
];

const BANKS = [
  { name: "Vietcombank", desc: "Hệ thống ổn định, lãi suất tốt" },
  { name: "MSB", desc: "Linh hoạt phê duyệt, bảo lãnh tiến độ" },
  { name: "MB Bank", desc: "Giải ngân nhanh, ưu đãi quân đội" },
];

export default function LegalSection() {
  return (
    <section id="phap-ly" className="section-padding bg-bg-secondary relative">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <p className="badge-gold mb-4">Pháp lý minh bạch</p>
            <h2 className="heading-section mb-4">
              Hồ Sơ Pháp Lý —{" "}
              <span className="text-gold-gradient">Đầy Đủ & Kiểm Chứng</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[600px] mx-auto">
              Tất cả giấy tờ pháp lý đã được Sở Xây dựng TP. Đà Nẵng xác nhận. Sổ hồng lâu dài
              cho căn hộ.
            </p>
          </div>
        </ScrollReveal>

        {/* Legal checklist */}
        <div className="space-y-3 mb-10">
          {LEGAL_ITEMS.map((item, i) => (
            <ScrollReveal key={i} index={i}>
              <div
                className={`card p-5 flex items-start gap-4 border-l-2 ${
                  item.ok ? "border-l-success" : "border-l-gold-500"
                }`}
              >
                <span className="text-xl flex-shrink-0 mt-0.5">{item.status}</span>
                <div>
                  <p className="text-text-primary font-semibold text-sm">{item.title}</p>
                  <p className="text-text-secondary text-xs mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Banks */}
        <ScrollReveal>
          <div className="card p-6 md:p-8">
            <h3 className="heading-sub text-center mb-6">
              Ngân Hàng <span className="text-gold-gradient">Đồng Hành</span>
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {BANKS.map((bank, i) => (
                <div key={i} className="text-center p-4 rounded-xl border border-white/5">
                  <p className="text-gold-400 font-bold text-lg">{bank.name}</p>
                  <p className="text-text-muted text-xs mt-1">{bank.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-text-muted text-xs">
                Vay tối đa <strong className="text-gold-400">70%</strong> · Ân hạn lãi{" "}
                <strong className="text-gold-400">0% trong 24 tháng</strong> · Ân hạn gốc{" "}
                <strong className="text-gold-400">36 tháng</strong> · Thời hạn vay{" "}
                <strong className="text-gold-400">tối đa 35 năm</strong>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
