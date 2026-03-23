import ProductCard from "../ui/ProductCard";
import { products } from "@/data/products";

export default function TheWorkshop() {
  const safetyGear = products.filter((p) => p.category === "Safety Gear");

  return (
    <section id="the-workshop" className="relative py-32 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-widest text-white mb-8">
            The Workshop
          </h2>
          <div className="prose prose-invert prose-lg text-gray-400 font-light">
            <p>
              Excellence cannot be rushed. It must be protected. The Workshop is our dedication to the process, honoring the artisans who brave extreme temperatures and sharp edges to deliver perfection.
            </p>
            <p className="mt-4">
              Explore our industrial sourcing arm, offering specialized gear crafted to endure the brutal environment of the forge while offering surgical precision.
            </p>
          </div>
          
          <div className="mt-12 p-6 glass-panel border-l-4 border-l-primary inline-block">
            <p className="font-mono text-sm tracking-widest text-[#a0a0a0]">
              &gt; INTEGRITY PROTOCOL_ACTIVE
              <br/>
              &gt; HEAT_RESISTANCE: MAXIMUM
              <br/>
              &gt; STATUS: DEPLOYED
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {safetyGear.map((product) => (
            <ProductCard key={product.item_id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
