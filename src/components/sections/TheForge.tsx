"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../ui/ProductCard";
import { products } from "@/data/products";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TheForge() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  // Get raw materials
  const rawMaterials = products.filter(p => p.category === "Raw Material");

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax effect on the background elements
      gsap.to(".parallax-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Liquid reveal effect on the products
      gsap.from(".raw-product", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="the-forge" ref={sectionRef} className="relative min-h-screen py-32 overflow-hidden bg-[#0d0d0d]">
      <div className="absolute inset-0 z-0 opacity-20 parallax-bg" 
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(200,200,200,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(100,100,100,0.1) 0%, transparent 40%)"
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold uppercase tracking-widest text-primary mb-6">
            The Forge
          </h2>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            Raw power meets precise geometry. Industrial-grade materials subjected to extreme heat and precision hammering, 
            forming the flawless foundation of every masterpiece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rawMaterials.map((product) => (
            <div key={product.item_id} className="raw-product">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
