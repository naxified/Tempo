import { FridgeClub } from "@/components/modules/Home/Club/FridgeClub";
import { Flagship } from "@/components/modules/Home/Flagship/Flagship";
import { Hero } from "@/components/modules/Home/Hero/Hero";
import { HomeRoot } from "@/components/modules/Home/HomeRoot";
import { Lineup } from "@/components/modules/Home/Lineup/Lineup";
import { Method } from "@/components/modules/Home/Method/Method";
import { Offer } from "@/components/modules/Home/Offer/Offer";
import { Reviews } from "@/components/modules/Home/Reviews/Reviews";
import { TempoStack } from "@/components/modules/Home/Tempos/TempoStack";
import { Words } from "@/components/modules/Home/Words/Words";

export default function HomePage() {
  return (
    <HomeRoot>
      <Hero />
      <Flagship />
      <Lineup />
      <Method />
      <TempoStack />
      <Words />
      <FridgeClub />
      <Reviews />
      <Offer />
    </HomeRoot>
  );
}
