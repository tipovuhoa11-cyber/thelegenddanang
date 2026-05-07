"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "../shared/ScrollReveal";

const PAYMENT_AMOUNT = 19000;
const POLLING_INTERVAL = 4000; // 4 seconds
const TIMEOUT_LIMIT = 60000; // 60 seconds

export default function CtaSection() {
  const [formState, setFormState] = useState({
    fullName: "",
    phone: "",
    email: "",
    interest: "both",
  });

  const [submitting, setSubmitting] = useState(false);
  const [paymentData, setPaymentData] = useState<{ orderId: string; amount: number } | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "paid" | "timeout">("pending");
  const [timeLeft, setTimeLeft] = useState(60);

  // Poll for payment status
  const checkStatus = useCallback(async () => {
    if (!paymentData || paymentStatus === "paid") return;

    try {
      const res = await fetch(`/api/check-payment?orderId=${paymentData.orderId}`);
      const data = await res.json();

      if (data.result === "success" && data.status === "PAID") {
        setPaymentStatus("paid");
      }
    } catch (error) {
      console.error("Polling error:", error);
    }
  }, [paymentData, paymentStatus]);

  useEffect(() => {
    let pollTimer: NodeJS.Timeout;
    let countdownTimer: NodeJS.Timeout;

    if (paymentData && paymentStatus === "pending") {
      // Polling every 4 seconds
      pollTimer = setInterval(checkStatus, POLLING_INTERVAL);

      // Countdown
      countdownTimer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setPaymentStatus("timeout");
            clearInterval(pollTimer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(pollTimer);
      clearInterval(countdownTimer);
    };
  }, [paymentData, paymentStatus, checkStatus]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phoneRegex = /^(0|\+84)[0-9]{9}$/;
    if (!phoneRegex.test(formState.phone.replace(/\s/g, ""))) {
      alert("Vui lòng nhập số điện thoại hợp lệ (VD: 0356158899)");
      return;
    }

    setSubmitting(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          phone: formState.phone.replace(/\s/g, ""),
          source: params.get("utm_source") || "direct",
          medium: params.get("utm_medium") || "",
          campaign: params.get("utm_campaign") || "",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setPaymentData({ orderId: data.orderId, amount: data.amount });
      } else {
        alert("Có lỗi xảy ra. Vui lòng thử lại hoặc gọi 0356 158 899.");
      }
    } catch {
      alert("Không thể gửi. Vui lòng gọi trực tiếp 0356 158 899.");
    } finally {
      setSubmitting(false);
    }
  };

  const qrUrl = paymentData
    ? `https://qr.sepay.vn/img?acc=962476666688888&bank=BIDV&amount=${paymentData.amount}&des=${paymentData.orderId}&template=compact`
    : "";

  return (
    <section id="lien-he" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-500/[0.04] blur-[120px] rounded-full" />

      <div className="section-container relative max-w-[700px]">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="badge-gold mb-4">Đăng ký nhận thông tin</p>
            <h2 className="heading-section mb-4">
              Nhận Bảng Giá & <span className="text-gold-gradient">Chính Sách Mới Nhất</span>
            </h2>
            <div className="gold-line-center mb-6" />
            <p className="text-text-secondary max-w-[500px] mx-auto">
              Để lại thông tin để nhận tài liệu dự án, bảng giá chi tiết và chính sách chiết khấu
              mới nhất — chỉ với 19.000đ phí xác thực.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal index={1}>
          {!paymentData ? (
            <form onSubmit={handleSubmit} className="card p-6 md:p-10">
              <div className="space-y-5">
                <div>
                  <label htmlFor="fullName" className="block text-text-secondary text-sm font-medium mb-2">
                    Họ và tên <span className="text-gold-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                    placeholder="Nguyễn Văn A"
                    className="input-field w-full bg-bg-secondary border border-white/10 rounded-btn px-4 py-3 text-text-primary text-sm focus:outline-none focus:border-gold-500/50"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-text-secondary text-sm font-medium mb-2">
                    Số điện thoại <span className="text-gold-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="0356 158 899"
                    className="input-field w-full bg-bg-secondary border border-white/10 rounded-btn px-4 py-3 text-text-primary text-sm focus:outline-none focus:border-gold-500/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-text-secondary text-sm font-medium mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="email@example.com"
                    className="input-field w-full bg-bg-secondary border border-white/10 rounded-btn px-4 py-3 text-text-primary text-sm focus:outline-none focus:border-gold-500/50"
                  />
                </div>
                <div>
                  <label className="block text-text-secondary text-sm font-medium mb-3">Nhu cầu của bạn</label>
                  <div className="flex flex-wrap gap-3">
                    {[{ value: "residence", label: "Để ở" }, { value: "invest", label: "Đầu tư" }, { value: "both", label: "Cả hai" }].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFormState({ ...formState, interest: opt.value })}
                        className={`px-5 py-2.5 rounded-btn text-sm font-medium transition-all ${
                          formState.interest === opt.value ? "bg-gold-500 text-bg-primary" : "bg-bg-secondary text-text-secondary border border-white/10 hover:border-gold-500/30"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full text-base py-4">
                  {submitting ? "Đang xử lý..." : "Nhận Tài Liệu Ngay (19.000đ)"}
                </button>
              </div>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-6 md:p-8 text-center relative overflow-hidden">
              {paymentStatus === "paid" ? (
                <div className="py-8">
                  <div className="w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">✅</span>
                  </div>
                  <h3 className="heading-sub text-gold-400 mb-4">Thanh Toán Thành Công!</h3>
                  <p className="text-text-secondary mb-8">
                    Cảm ơn bạn đã tin tưởng. Vui lòng tham gia Group Zalo bên dưới để nhận tài liệu và được hỗ trợ trực tiếp từ đội ngũ chuyên gia.
                  </p>
                  <a href="https://zalo.me/g/jytfbx282" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 px-8 py-4">
                    Tham Gia Group Zalo Ngay
                  </a>
                </div>
              ) : (
                <>
                  <h3 className="heading-sub text-gold-400 mb-2">Xác Thực Thanh Toán</h3>
                  <p className="text-text-secondary text-sm mb-6">
                    Quét mã QR bên dưới để thanh toán phí xác thực **19.000đ**. <br/> Hệ thống sẽ tự động chuyển hướng khi nhận được tiền.
                  </p>

                  <div className="relative w-64 h-64 mx-auto bg-white p-2 rounded-xl mb-6 border-4 border-gold-500/20">
                    <Image src={qrUrl} alt="Payment QR Code" fill className="object-contain p-2" unoptimized />
                    {paymentStatus === "pending" && (
                      <div className="absolute -top-3 -right-3 bg-gold-500 text-bg-primary text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                        {timeLeft}s
                      </div>
                    )}
                  </div>

                  <div className="bg-bg-secondary rounded-lg p-4 mb-6 border border-white/5 text-left space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Mã đơn hàng:</span>
                      <span className="text-gold-400 font-bold">{paymentData.orderId}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Số tiền:</span>
                      <span className="text-text-primary">19.000đ</span>
                    </div>
                  </div>

                  {paymentStatus === "timeout" ? (
                    <div className="space-y-4">
                      <p className="text-gold-400 text-xs font-medium bg-gold-500/5 py-2 rounded">
                        Đã hết thời gian chờ tự động. Vui lòng nhấn xác nhận nếu bạn đã chuyển khoản.
                      </p>
                      <button onClick={() => setPaymentStatus("paid")} className="btn-primary w-full py-3">
                        Tôi Đã Thanh Toán
                      </button>
                      <a href="https://zalo.me/g/jytfbx282" className="text-text-muted text-sm hover:text-gold-400 transition-colors block">
                        Gặp sự cố? Vào Group Zalo hỗ trợ
                      </a>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-text-muted text-sm animate-pulse">
                      <div className="w-2 h-2 bg-gold-500 rounded-full" />
                      Đang chờ hệ thống xác nhận...
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
