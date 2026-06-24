'use client'
import { useState } from 'react'
import { companyInfo } from '@/data/siteData'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '', phone: '', productType: '', quantity: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend / Formspree / Google Sheets
    // Example Formspree: fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: JSON.stringify(formData) })
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  const contactItems = [
    { icon: 'phone', label: 'โทรศัพท์', value: companyInfo.phone },
    { icon: 'line', label: 'Line', value: companyInfo.lineId },
    { icon: 'facebook', label: 'Facebook', value: companyInfo.facebookPage },
    { icon: 'location', label: 'ที่อยู่', value: companyInfo.address },
  ]

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#C8963E] font-semibold text-sm uppercase tracking-widest">ติดต่อเรา</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3 mb-4">ติดต่อสั่งซื้อ</h2>
          <p className="text-gray-500 max-w-xl mx-auto">สนใจสินค้า สอบถามราคา หรือสั่งซื้อจำนวนมาก สามารถติดต่อทีมงานทองขจีได้โดยตรง</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact info */}
          <div className="space-y-5">
            {contactItems.map((item) => (
              <div key={item.label} className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#1B4332]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#1B4332]">
                  {item.icon === 'phone' && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  )}
                  {item.icon === 'line' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.04 2 11.04c0 4.45 3.16 8.17 7.45 9.02l1.07.23-.07-2.16C6.74 17.5 4 14.51 4 11.04 4 7.14 7.58 4 12 4s8 3.14 8 7.04c0 3.47-2.74 6.46-6.45 6.09l-.07 2.16 1.07-.23C18.84 19.21 22 15.49 22 11.04 22 6.04 17.52 2 12 2z"/>
                    </svg>
                  )}
                  {item.icon === 'facebook' && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  )}
                  {item.icon === 'location' && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">{item.label}</div>
                  <div className="text-[#1B4332] font-medium text-sm">{item.value}</div>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="mt-6 aspect-video bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200">
              <div className="text-center">
                <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-xs text-gray-400">ใส่ Google Map Embed ที่นี่</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 bg-[#1B4332]/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#1B4332]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-bold text-[#1B4332] text-lg mb-2">ส่งข้อความสำเร็จ</h3>
                <p className="text-gray-500 text-sm">ทีมงานจะติดต่อกลับโดยเร็วที่สุด</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1B4332] mb-1.5">ชื่อ - นามสกุล</label>
                  <input
                    type="text"
                    required
                    placeholder="ชื่อของคุณ"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#1B4332] transition-colors"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B4332] mb-1.5">เบอร์โทรศัพท์</label>
                  <input
                    type="tel"
                    required
                    placeholder="08X-XXX-XXXX"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#1B4332] transition-colors"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B4332] mb-1.5">ประเภทสินค้าที่สนใจ</label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#1B4332] transition-colors bg-white"
                    value={formData.productType}
                    onChange={e => setFormData({...formData, productType: e.target.value})}
                  >
                    <option value="">เลือกประเภทสินค้า</option>
                    <option>ข้าวเปลือกไก่ชน</option>
                    <option>ข้าวเปลือกเมล็ดสั้น</option>
                    <option>ข้าวเปลือกเมล็ดยาว</option>
                    <option>ข้าวสำหรับสัตว์เลี้ยง</option>
                    <option>ต้องการข้อมูลเพิ่มเติม</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B4332] mb-1.5">จำนวนที่ต้องการ (กก. / กระสอบ)</label>
                  <input
                    type="text"
                    placeholder="เช่น 500 กก., 20 กระสอบ"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#1B4332] transition-colors"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B4332] mb-1.5">ข้อความเพิ่มเติม</label>
                  <textarea
                    rows={3}
                    placeholder="รายละเอียดเพิ่มเติม..."
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#1B4332] transition-colors resize-none"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <button type="submit" className="w-full py-3 bg-[#1B4332] text-white font-semibold rounded-lg hover:bg-[#2D6A4F] transition-colors duration-200">
                  ส่งข้อความ
                </button>
                <p className="text-xs text-gray-400 text-center">
                  ฟอร์มนี้พร้อมเชื่อมต่อกับ Formspree หรือ Google Sheets
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
