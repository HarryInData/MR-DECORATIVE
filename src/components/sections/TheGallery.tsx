import ProductCard from "../ui/ProductCard";
import { products } from "@/data/products";

export default function TheGallery() {
  const handicrafts = products.filter((p) => p.category === "Handicraft");

  return (
    <section id="the-gallery" className="relative min-h-screen py-32 bg-[#121212] flex items-center">
      <div className="container mx-auto px-6">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-10">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-widest text-white mb-6">
              The Gallery
            </h2>
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              Where industrial force solidifies into pure elegance. Finished designs resting on minimalist pedestals, waiting to define your space.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-24">
          {handicrafts.map((product) => (
            <div key={product.item_id} className="relative group">
              {/* CSS Pedestal effect */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-gradient-to-t from-black to-transparent opacity-80 rounded-full blur-xl transition-all duration-500 group-hover:scale-110 group-hover:blur-2xl"></div>
              <div className="relative z-10 translate-y-0 transition-transform duration-700 ease-out group-hover:-translate-y-4">
                <ProductCard product={product} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
