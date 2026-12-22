import { Background } from "@/components/Background";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Pipeline } from "@/components/Pipeline";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-md bg-live px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Background />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Pipeline />
        <Projects />
        <Timeline />
        <Stack />
      </main>
      <Footer />
    </>
  );
}
