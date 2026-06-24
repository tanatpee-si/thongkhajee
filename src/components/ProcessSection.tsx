import { processSteps } from '@/data/siteData'

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-[#1B4332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-[#C8963E] font-semibold text-sm uppercase tracking-widest">ขั้นตอนการทำงาน</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mt-3 mb-4">กระบวนการคัดสรรและส่งมอบ</h2>
          <p className="text-white/60 max-w-xl mx-auto">ทุกขั้นตอนออกแบบมาเพื่อให้ลูกค้าได้รับสินค้าที่มีคุณภาพสม่ำเสมอ</p>
        </div>

        {/* Desktop: horizontal steps */}
        <div className="hidden lg:flex items-start gap-0">
          {processSteps.map((step, index) => (
            <div key={step.step} className="flex-1 relative">
              {/* Connector line */}
              {index < processSteps.length - 1 && (
                <div className="absolute top-6 left-1/2 w-full h-0.5 bg-[#C8963E]/30 z-0" />
              )}
              <div className="relative z-10 flex flex-col items-center text-center px-4">
                <div className="w-12 h-12 bg-[#C8963E] text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shadow-lg">
                  {step.step}
                </div>
                <h3 className="font-bold text-white text-sm mb-2">{step.title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: vertical steps */}
        <div className="lg:hidden flex flex-col gap-0">
          {processSteps.map((step, index) => (
            <div key={step.step} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-[#C8963E] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {step.step}
                </div>
                {index < processSteps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-[#C8963E]/30 my-2" style={{minHeight: '2rem'}} />
                )}
              </div>
              <div className="pb-8">
                <h3 className="font-bold text-white mb-1">{step.title}</h3>
                <p className="text-white/60 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
