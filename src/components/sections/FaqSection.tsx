"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "../shared/ScrollReveal";

const FAQ_DATA = [
  {
    q: "Dự án đã đủ điều kiện mở bán chưa?",
    a: "Đã có. Sở Xây dựng TP. Đà Nẵng đã cấp Công văn số 1818/SXD-QLN chấp thuận hợp đồng mua bán căn hộ. Dự án cũng đã được chấp thuận huy động vốn từ ngày 21/03/2025.",
  },
  {
    q: "Sổ đỏ có đang thế chấp không?",
    a: "Có. Sổ đỏ tổng thể đang thế chấp tại Ngân hàng MSB theo Công văn 674/SXD-QLN. Theo quy định, chủ đầu tư sẽ giải chấp từng căn hộ trước khi ký hợp đồng mua bán chính thức với khách hàng.",
  },
  {
    q: "Tiến độ thi công hiện tại ra sao?",
    a: "Tính đến T04/2026, dự án đã hoàn thành 100% phần hầm B1, B2, B3 bằng công nghệ Semi Top-Down và đang thi công phần thân tòa tháp. Tiến độ bám sát kế hoạch.",
  },
  {
    q: "Bàn giao khi nào?",
    a: "Dự kiến bàn giao toàn bộ vào Q1/2028, phần thô từ Q4/2027. Tiến độ được MSB bảo lãnh, cam kết hoàn tiền nếu chậm tiến độ.",
  },
  {
    q: "Giá bán căn hộ bao nhiêu?",
    a: "Giá từ 116–170 triệu/m² (đã gồm VAT + KPBT), tương đương khoảng 5–17 tỷ/căn tùy loại hình và vị trí. Liên hệ để nhận bảng giá chi tiết theo từng căn.",
  },
  {
    q: "Chính sách vay ngân hàng thế nào?",
    a: "Hỗ trợ vay tối đa 70% qua Vietcombank, MSB, MB Bank. Lãi suất ưu đãi 0% trong 12–24 tháng, ân hạn gốc tới 36 tháng, thời hạn vay tối đa 35 năm.",
  },
  {
    q: "Người nước ngoài có mua được không?",
    a: "Có. Tối đa 10% số căn hộ mỗi tòa dành cho người nước ngoài, sở hữu 50 năm (có thể gia hạn). Phù hợp đầu tư cho thuê.",
  },
  {
    q: "Nhà mẫu ở đâu?",
    a: "Đà Nẵng: Tầng 4–5, MSB Tower, Lô A33-A34, đường 2/9, Hải Châu. Hà Nội: Tầng 24, TNR Tower, 54A Nguyễn Chí Thanh, Đống Đa. Mở cửa 9h–21h hàng ngày. Đăng ký tour VIP qua hotline.",
  },
  {
    q: "Đơn vị quản lý vận hành là ai?",
    a: "Accor — tập đoàn quản lý khách sạn hàng đầu thế giới (Sofitel, Pullman, MGallery...). Đảm bảo chuẩn dịch vụ 5 sao quốc tế cho cả khách sạn lẫn căn hộ.",
  },
  {
    q: "Lợi suất cho thuê bao nhiêu?",
    a: "Ước tính 8–12%/năm. Căn 2PN cho thuê ngắn hạn 30–60 triệu/tháng (tùy mùa), dài hạn 15–20 triệu/tháng. Accor hỗ trợ vận hành cho thuê chuyên nghiệp.",
  },
  {
    q: "Có chiết khấu thanh toán sớm không?",
    a: "Có. Chiết khấu tới 8–10% nếu thanh toán 70–100% trong 30 ngày. Ngoài ra có chiết khấu Early Bird 1% cho khách đặt cọc sớm và quà tặng nội thất.",
  },
  {
    q: "Xem thông tin pháp lý gốc ở đâu?",
    a: "Toàn bộ văn bản pháp lý gốc có thể kiểm tra tại Sở Xây dựng và Sở TNMT TP. Đà Nẵng. Bản scan cũng được cung cấp trên website chính thức thelegendanang.com.vn/van-ban-phap-ly/",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-bg-primary relative">
      <div className="section-container max-w-[800px]">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="badge-gold mb-4">Câu hỏi thường gặp</p>
            <h2 className="heading-section mb-4">
              Giải Đáp{" "}
              <span className="text-gold-gradient">Thắc Mắc Của Bạn</span>
            </h2>
            <div className="gold-line-center" />
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {FAQ_DATA.map((faq, i) => (
            <ScrollReveal key={i} index={Math.min(i, 4)}>
              <div className="card overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-text-primary font-medium text-sm pr-4 flex items-start gap-3">
                    <span className="text-gold-500 font-heading font-bold text-xs mt-0.5 flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gold-400 text-xl flex-shrink-0"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-14">
                        <p className="text-text-secondary text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
