import { companyInfo } from '@/data/siteData'

export default function Credibility() {
  const infoItems = [
    { label: 'บริษัท', value: companyInfo.companyNameTH },
    { label: 'ชื่อภาษาอังกฤษ', value: companyInfo.companyNameEN },
    { label: 'แบรนด์', value: companyInfo.brandNameTH },
    { label: 'ประเภทธุรกิจ', value: companyInfo.businessType },
    { label: 'ที่ตั้ง', value: companyInfo.address },
    { label: 'เลขทะเบียนนิติบุคคล', value: companyInfo.registrationNumber },
  ]

  return (
    <section className="py-20 lg:py-24 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-[#C8963E] font-semibold text-sm uppercase tracking-widest">ความน่าเชื่อถือ</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3 mb-2">ข้อมูลบริษัท</h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="divide-y divide-gray-50">
              {infoItems.map((item) => (
                <div key={item.label} className="flex gap-4 px-6 py-4">
                  <span className="text-gray-400 text-sm w-40 flex-shrink-0">{item.label}</span>
                  <span className="text-[#1B4332] font-medium text-sm">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 bg-[#FAFAF7] border-t border-gray-100">
              <p className="text-xs text-gray-400">
                * ข้อมูลบางส่วนสามารถปรับแก้ได้ตามเอกสารจริงของบริษัท กรุณาแก้ไขใน <code className="bg-gray-100 px-1 rounded">src/data/siteData.ts</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
