"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden
                     bg-bg-primary/95 backdrop-blur-xl border-t border-gold-500/15
                     px-4 py-3 flex items-center gap-3"
        >
          <a
            href="tel:0356158899"
            className="flex-1 btn-secondary text-center text-[13px] px-3 py-2.5"
          >
            📞 Gọi Ngay
          </a>
          <a
            href="#lien-he"
            className="flex-1 btn-primary text-center text-[13px] px-3 py-2.5"
          >
            Nhận Bảng Giá
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
