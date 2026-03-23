import HeroScene from "@/components/3d/HeroScene";
import TheForge from "@/components/sections/TheForge";
import TheGallery from "@/components/sections/TheGallery";
import TheWorkshop from "@/components/sections/TheWorkshop";

export default function Home() {
  return (
    <main className="bg-background text-foreground selection:bg-primary selection:text-black">
      <HeroScene />
      <TheForge />
      <TheGallery />
      <TheWorkshop />
    </main>
  );
}
