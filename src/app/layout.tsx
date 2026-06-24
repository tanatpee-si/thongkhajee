import type { Metadata } from 'next'
import { Prompt } from 'next/font/google'
import './globals.css'

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-prompt',
})

export const metadata: Metadata = {
  title: 'ทองขจี | ข้าวเปลือกคุณภาพ สำหรับร้านค้าส่งและฟาร์ม',
  description: 'ทองขจี แบรนด์ข้าวเปลือกภายใต้บริษัท อานนท์อินเตอร์ไรซ์ จำกัด คัดสรรข้าวเปลือกคุณภาพ ข้าวเปลือกไก่ชน เมล็ดสั้น เมล็ดยาว และข้าวสำหรับสัตว์เลี้ยง',
  keywords: ['ข้าวเปลือก', 'ข้าวเปลือกไก่ชน', 'ข้าวไก่ชน', 'ข้าวเปลือกเมล็ดสั้น', 'ข้าวเปลือกเมล็ดยาว', 'ทองขจี', 'อานนท์อินเตอร์ไรซ์'],
  openGraph: {
    title: 'ทองขจี | ข้าวเปลือกคุณภาพ สำหรับร้านค้าส่งและฟาร์ม',
    description: 'ทองขจี แบรนด์ข้าวเปลือกภายใต้บริษัท อานนท์อินเตอร์ไรซ์ จำกัด',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={prompt.variable}>
      <body className={`${prompt.className} antialiased`}>{children}</body>
    </html>
  )
}
