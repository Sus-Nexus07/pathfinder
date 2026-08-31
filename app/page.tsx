import Hero from "@/components/landing/hero";
import Navbar from "@/components/landing/navbar";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07070a]">
      <Navbar />
      <Hero />
    </main>
  );
}