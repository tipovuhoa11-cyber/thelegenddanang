export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-white/5">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full border-2 border-gold-500 flex items-center justify-center">
                <span className="text-gold-500 font-heading font-bold text-sm">TL</span>
              </div>
              <div>
                <span className="text-gold-400 font-heading font-bold text-[15px] tracking-wide">
                  THE LEGEND
                </span>
                <span className="block text-text-muted text-[10px] tracking-[0.2em] uppercase">
                  Đà Nẵng
                </span>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Tổ hợp căn hộ – khách sạn 5 sao – trung tâm thương mại tại trung tâm Đà Nẵng.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold-400 font-bold text-sm uppercase tracking-wider mb-4">
              Liên Hệ
            </h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-gold-500 mt-0.5">📍</span>
                Lô A20, Võ Văn Kiệt, An Hải Tây, Sơn Trà, Đà Nẵng
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold-500">📞</span>
                <a href="tel:0356158899" className="hover:text-gold-400 transition-colors">
                  0356 158 899
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold-500">✉️</span>
                <a href="mailto:info@thelegendanang.com.vn" className="hover:text-gold-400 transition-colors">
                  info@thelegendanang.com.vn
                </a>
              </li>
            </ul>
          </div>

          {/* Showroom */}
          <div>
            <h4 className="text-gold-400 font-bold text-sm uppercase tracking-wider mb-4">
              Nhà Mẫu
            </h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <strong className="text-text-primary text-xs">Đà Nẵng:</strong>
                <br />
                Tầng 4–5, MSB Tower, Lô A33-A34, đường 2/9, Hải Châu
              </li>
              <li>
                <strong className="text-text-primary text-xs">Hà Nội:</strong>
                <br />
                Tầng 24, TNR Tower, 54A Nguyễn Chí Thanh, Đống Đa
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-10 pt-8 border-t border-white/5">
          <p className="text-text-muted text-xs leading-relaxed mb-4">
            <strong className="text-text-secondary">Miễn trừ trách nhiệm:</strong> Thông tin được cập nhật vào tháng 04/2026 và chỉ mang tính chất tham khảo. Các chỉ số về lợi suất và tiềm năng tăng giá là ước tính dựa trên dữ liệu thị trường tại thời điểm công bố, không cấu thành một cam kết lợi nhuận từ phía Chủ đầu tư. Quý khách hàng vui lòng đối chiếu hồ sơ pháp lý chính thức tại Sở Xây dựng TP. Đà Nẵng và tham vấn đơn vị phân phối ủy quyền trước khi thực hiện giao dịch.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-xs">
            <div>
              <p>© 2026 The Legend Danang.</p>
              <p>Chủ đầu tư: Công ty TNHH MTV VIPICO.</p>
            </div>
            <p>Phát triển bởi: ROX Signature — Thành viên ROX Group.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
