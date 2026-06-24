'use client'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'หน้าแรก', href: '#hero' },
  { label: 'เกี่ยวกับเรา', href: '#about' },
  { label: 'สินค้า', href: '#products' },
  { label: 'กระบวนการคัดสรร', href: '#process' },
  { label: 'ทำไมต้องทองขจี', href: '#why' },
  { label: 'ติดต่อเรา', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#hero" className="flex flex-col leading-tight">
            <span className="text-xl lg:text-2xl font-bold text-[#1B4332] tracking-wide">ทองขจี</span>
            <span className="text-[10px] lg:text-xs text-[#C8963E] font-medium tracking-widest uppercase">by ANON INTER RICE</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-gray-600 hover:text-[#1B4332] font-medium transition-colors duration-200">
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:inline-flex items-center px-4 py-2 bg-[#1B4332] text-white text-sm font-semibold rounded-lg hover:bg-[#2D6A4F] transition-colors duration-200">
              ติดต่อสั่งซื้อ
            </a>
            <button
              className="lg:hidden p-2 text-[#1B4332]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-3 text-gray-700 hover:text-[#1B4332] hover:bg-[#FDF6EC] rounded-lg font-medium transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact" className="mt-2 px-3 py-3 bg-[#1B4332] text-white text-center font-semibold rounded-lg" onClick={() => setMenuOpen(false)}>
                ติดต่อสั่งซื้อ
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
