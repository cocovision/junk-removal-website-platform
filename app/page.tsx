import { HomeHero } from "@/components/home/HomeHero";
import { DemoBusinesses } from "@/components/home/DemoBusinesses";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <HomeHero />
      <DemoBusinesses />
    </div>
  );
}