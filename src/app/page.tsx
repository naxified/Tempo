import { Flagship } from "@/components/modules/Home/Flagship/Flagship";
import { Hero } from "@/components/modules/Home/Hero/Hero";
import { HomeRoot } from "@/components/modules/Home/HomeRoot";
import { Lineup } from "@/components/modules/Home/Lineup/Lineup";
// from "@/components/modules/Home/HomeRoot";

export default function HomePage() {
  return (
    <HomeRoot>
      <Hero />
      <Flagship />
      <Lineup />
    </HomeRoot>
  );
}
