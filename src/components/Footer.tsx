import { companyInfo } from '@/data/siteData'

const navLinks = [
  { label: 'หน้าแรก', href: '#hero' },
  { label: 'เกี่ยวกับเรา', href: '#about' },
  { label: 'สินค้า', href: '#products' },
  { label: 'กระบวนการคัดสรร', href: '#process' },
  { label: 'ทำไมต้องทองขจี', href: '#why' },
  { label: 'ติดต่อเรา', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F2A1E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="text-2xl font-bold text-white">ทองขจี</div>
              <div className="text-xs text-[#C8963E] tracking-widest uppercase mt-0.5">by ANON INTER RICE</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">ข้าวเปลือกคัดสรร เพื่อผู้ใช้งานจริง</p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-semibold text-sm text-white/80 mb-4 uppercase tracking-wider">เมนู</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/50 hover:text-white text-sm transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm text-white/80 mb-4 uppercase tracking-wider">ติดต่อ</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>โทร: {companyInfo.phone}</li>
              <li>Line: {companyInfo.lineId}</li>
              <li>Facebook: {companyInfo.facebookPage}</li>
              <li className="leading-relaxed">{companyInfo.address}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-white/30 text-xs">
          <p>&copy; {new Date().getFullYear()} {companyInfo.companyNameEN}. All rights reserved.</p>
          <p>{companyInfo.brandNameTH} — {companyInfo.brandNameEN}</p>
        </div>
      </div>
    </footer>
  )
}
