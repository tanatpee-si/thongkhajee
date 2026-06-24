interface Product {
  id: number
  name: string
  description: string
  suitableFor: string[]
  badge: string
  image: string
  packageSize?: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col">
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-[#FDF6EC] flex flex-col items-center justify-center relative">
        <svg className="w-12 h-12 text-[#C8963E]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-xs text-gray-400 mt-2">ใส่ภาพสินค้าจริงที่นี่</p>
        {/* Badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#1B4332] text-white text-xs font-semibold rounded-full">
          {product.badge}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-[#1B4332] text-base mb-2">{product.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-3 flex-1">{product.description}</p>
        {product.packageSize && (
          <p className="text-xs text-gray-400 mb-3">ขนาดบรรจุ: {product.packageSize}</p>
        )}
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.suitableFor.map((tag) => (
            <span key={tag} className="px-2.5 py-1 bg-[#FDF6EC] text-[#1B4332] text-xs rounded-full border border-[#C8963E]/30">
              {tag}
            </span>
          ))}
        </div>
        <a href="#contact" className="w-full py-2.5 text-center text-sm font-semibold text-[#1B4332] border-2 border-[#1B4332] rounded-lg hover:bg-[#1B4332] hover:text-white transition-colors duration-200 block">
          สอบถามสินค้า
        </a>
      </div>
    </div>
  )
}
