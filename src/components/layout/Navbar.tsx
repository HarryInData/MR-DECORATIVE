import Link from "next/link";
import { AlignRight } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-widest uppercase flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-gray-200 to-gray-600 rounded-sm"></div>
          Mr Decorative
        </Link>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wider text-gray-300">
          <Link href="#the-forge" className="hover:text-white transition-colors">The Forge</Link>
          <Link href="#the-gallery" className="hover:text-white transition-colors">The Gallery</Link>
          <Link href="#the-workshop" className="hover:text-white transition-colors">The Workshop</Link>
        </nav>
        <button className="md:hidden text-gray-300 hover:text-white">
          <AlignRight className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
