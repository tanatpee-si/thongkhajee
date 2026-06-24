export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-[#1B4332] overflow-hidden pt-16 lg:pt-20">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #C8963E 0%, transparent 50%), radial-gradient(circle at 75% 75%, #52B788 0%, transparent 50%)`
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text */}
        <div>
          <span className="inline-block px-3 py-1 bg-[#C8963E]/20 text-[#C8963E] text-sm font-medium rounded-full mb-6 tracking-wide">
            ข้าวเปลือกคัดสรรคุณภาพ
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            ทองขจี<br />
            <span className="text-[#C8963E]">ข้าวเปลือกคุณภาพ</span><br />
            <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white/80">สำหรับผู้ค้าส่ง ฟาร์ม<br />และผู้ใช้งานจริง</span>
          </h1>
          <p className="text-white/70 text-base lg:text-lg leading-relaxed mb-8 max-w-lg">
            เราคัดสรรข้าวเปลือกอย่างใส่ใจ ตั้งแต่คุณภาพเมล็ด ความสะอาด ความชื้น และความสม่ำเสมอของสินค้า เพื่อส่งมอบข้าวเปลือกที่ลูกค้าวางใจได้
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#products" className="inline-flex items-center justify-center px-6 py-3.5 bg-[#C8963E] text-white font-semibold rounded-lg hover:bg-[#b8852d] transition-colors duration-200 text-sm lg:text-base">
              ดูสินค้าของเรา
            </a>
            <a href="#contact" className="inline-flex items-center justify-center px-6 py-3.5 bg-white/10 text-white border border-white/30 font-semibold rounded-lg hover:bg-white/20 transition-colors duration-200 text-sm lg:text-base">
              ติดต่อสั่งซื้อ
            </a>
          </div>
        </div>

        {/* Image Placeholder */}
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/10 border-2 border-dashed border-white/30 flex flex-col items-center justify-center text-center p-8">
            <svg className="w-16 h-16 text-white/40 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-white/60 font-medium text-sm">ใส่ภาพสินค้า / โรงงานจริงที่นี่</p>
            <p className="text-white/40 text-xs mt-1">เช่น ภาพกระสอบข้าว โกดัง หรือเมล็ดข้าว</p>
            <p className="text-white/40 text-xs">แนะนำขนาด: 800×600px</p>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#C8963E]/20 rounded-full blur-xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#52B788]/20 rounded-full blur-xl" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase">เลื่อนลง</span>
        <div className="w-0.5 h-8 bg-white/20 rounded-full" />
      </div>
    </section>
  )
}
