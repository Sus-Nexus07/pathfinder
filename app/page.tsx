import Hero from "@/components/landing/hero";
import HowItWorks from "@/components/landing/how-it-works";
import Navbar from "@/components/landing/navbar";
import ProblemSolution from "@/components/landing/problem-solution";
import Team from "@/components/landing/team";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07070a]">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <HowItWorks />
      <Team />
    </main>
  );
}