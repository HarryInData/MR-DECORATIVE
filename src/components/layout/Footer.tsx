export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 py-12 mt-24 text-gray-400">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-widest">Mr Decorative</h2>
          <p className="max-w-md text-sm leading-relaxed">
            Industrial elegance redefined. A luxury gallery for handicrafts and a technical catalog for premium raw materials.
          </p>
          <p className="mt-4 text-xs font-mono">Nand Gram, Ghaziabad</p>
        </div>
        <div className="flex md:justify-end items-end text-sm">
          <p>&copy; {new Date().getFullYear()} Mr Decorative. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
