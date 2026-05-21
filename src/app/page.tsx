import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/home/Hero"
import { CategoryShowcase } from "@/components/home/CategoryShowcase"
import { Bestsellers } from "@/components/home/Bestsellers"
import { LegacyStats } from "@/components/home/LegacyStats"
import { DistributorCTA } from "@/components/home/DistributorCTA"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <CategoryShowcase />
        <LegacyStats />
        <Bestsellers />
        <DistributorCTA />
      </main>
      <Footer />
    </>
  )
}
