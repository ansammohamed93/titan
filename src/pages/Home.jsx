import Hero from "../sections/Hero.jsx";
import Ticker from "../sections/Ticker.jsx";
import Programs from "../sections/Programs.jsx";
import Plan from "../sections/Plan.jsx";
import Session from "../sections/Session.jsx";
import Coaches from "../sections/Coaches.jsx";
import Mosaic from "../sections/Mosaic.jsx";
import Members from "../sections/Members.jsx";
import Pricing from "../sections/Pricing.jsx";
import Schedule from "../sections/Schedule.jsx";
import Visit from "../sections/Visit.jsx";
import JoinCta from "../sections/JoinCta.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Home() {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <Ticker />
      <Programs />
      <Plan />
      <Session />
      <Coaches />
      <Mosaic />
      <Members />
      <Pricing />
      <Schedule />
      <Visit />
      <JoinCta />
    </>
  );
}
