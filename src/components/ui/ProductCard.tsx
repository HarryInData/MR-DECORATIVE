import Image from "next/image";
import { Product, WHATSAPP_NUMBER } from "@/data/products";
import { MessageCircle } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Construct the WhatsApp URL
  const message = `Hello Mr Decorative, I am interested in the ${product.item_name} (ID: ${product.item_id}). Please provide pricing and availability.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div className="group glass-panel rounded-xl overflow-hidden shadow-2xl transition-transform duration-500 hover:-translate-y-2">
      <div className="relative w-full h-64 overflow-hidden">
        <Image 
          src={product.image_url} 
          alt={product.item_name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-gray-300 uppercase tracking-widest border border-white/10">
          {product.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-white">{product.item_name}</h3>
        <p className="text-xs text-gray-400 font-mono mb-4">ID: {product.item_id}</p>
        
        <ul className="mb-6 space-y-2">
          {product.technical_specs.map((spec, index) => (
            <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              {spec}
            </li>
          ))}
        </ul>

        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 px-4 bg-white hover:bg-gray-200 text-black font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Inquire via WhatsApp
        </a>
      </div>
    </div>
  );
}
