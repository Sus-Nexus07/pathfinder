import Hero from "@/components/landing/hero";
import Navbar from "@/components/landing/navbar";
import ProblemSolution from "@/components/landing/problem-solution";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07070a]">
      <Navbar />
      <Hero />
      <ProblemSolution />
    </main>
  );
}