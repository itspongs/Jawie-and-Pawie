import Image from "next/image";
import HomePage from "@/src/components/sections/home-page"
import CounterBanner from "@/src/components/sections/counter-banner"

export default function Home() {
  return (
    <>
    <div className="bg-main-background">
      <HomePage />
      <CounterBanner />
    </div>
    </>
    
  );
}
