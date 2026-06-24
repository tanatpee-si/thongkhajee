import { whyChooseUs } from '@/data/siteData'

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-[#C8963E] font-semibold text-sm uppercase tracking-widest">จุดเด่นของเรา</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3 mb-4">ทำไมลูกค้าจึงเลือกทองขจี</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => (
            <div key={i} className="flex gap-4 p-6 rounded-2xl bg-[#FAFAF7] border border-gray-100 hover:border-[#C8963E]/30 hover:shadow-sm transition-all duration-200">
              <div className="w-10 h-10 bg-[#C8963E]/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5 text-[#C8963E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-[#1B4332] mb-1">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
