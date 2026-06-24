export default function About() {
  const stats = [
    { label: 'ข้าวเปลือกคัดสรร', sub: 'หลายประเภท' },
    { label: 'บรรจุพร้อมจำหน่าย', sub: 'กระสอบมาตรฐาน' },
    { label: 'ลูกค้าซื้อประจำ', sub: 'ร้านค้าส่งและฟาร์ม' },
    { label: 'เหมาะกับ', sub: 'ผู้ประกอบการทุกขนาด' },
  ]

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <span className="text-[#C8963E] font-semibold text-sm uppercase tracking-widest">เกี่ยวกับเรา</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3 mb-6 leading-tight">
              เกี่ยวกับทองขจี
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                ทองขจี คือแบรนด์ข้าวเปลือกที่เกิดจากความตั้งใจในการคัดสรรวัตถุดิบข้าวคุณภาพ สำหรับลูกค้าที่ต้องการสินค้าที่เชื่อถือได้ ทั้งในด้านความสะอาด คุณภาพเมล็ด และความสม่ำเสมอของสินค้า
              </p>
              <p>
                เราดำเนินงานภายใต้บริษัท อานนท์อินเตอร์ไรซ์ จำกัด ซึ่งให้ความสำคัญกับการตรวจสอบคุณภาพ การจัดเก็บ การบรรจุ และการส่งมอบสินค้าให้ตรงตามความต้องการของลูกค้า
              </p>
              <p>
                ทองขจีมุ่งเป็นแบรนด์ข้าวเปลือกที่ลูกค้าไว้วางใจ สำหรับร้านค้าส่ง ฟาร์ม ผู้เลี้ยงไก่ชน และผู้ประกอบการที่ต้องการสินค้าคุณภาพในปริมาณต่อเนื่อง
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className={`rounded-2xl p-6 ${i % 2 === 0 ? 'bg-[#1B4332] text-white' : 'bg-[#FDF6EC] text-[#1B4332]'}`}>
                <div className="font-bold text-lg leading-snug mb-1">{s.label}</div>
                <div className={`text-sm ${i % 2 === 0 ? 'text-white/70' : 'text-gray-500'}`}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
