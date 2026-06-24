import ProductCard from './ProductCard'
import { products } from '@/data/siteData'

export default function Products() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-[#C8963E] font-semibold text-sm uppercase tracking-widest">สินค้าของเรา</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1B4332] mt-3 mb-4">สินค้าทองขจี</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">ข้าวเปลือกคัดสรรหลายประเภท เหมาะสำหรับลูกค้าแต่ละกลุ่มโดยเฉพาะ</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
