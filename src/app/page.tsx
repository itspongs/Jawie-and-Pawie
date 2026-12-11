import Image from "next/image";
import HomePage from "@/src/components/sections/home-page"
import CounterBanner from "@/src/components/sections/counter-banner"
import AboutPage from "@/src/components/sections/about-page"

export default function Home() {
  return (
    <>
    <div className="bg-main-background">
      <HomePage />
      <CounterBanner />
      <AboutPage />
    </div>
    </>
    
  );
}
