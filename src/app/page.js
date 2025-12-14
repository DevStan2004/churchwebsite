import Image from "next/image";
import Hero from "./components/Hero";
import Christmas from "./components/Christmas";
import Happening from "./components/Happening";
import Series from "./components/Series";
import SundayServices from "./components/SundayServices";
import Camp from "./components/Camp";
import Step from "./components/Step";
import Loving from "./components/Loving";
import StayConnected from "./components/StayConnected";
import ServiceTimes from "./components/ServiceTimes";

export default function Home() {
  return (
    <>
      <Hero />
      <Christmas />
      <Happening />
      <Series />
      <SundayServices />
      <Camp />
      <Step />
      <Loving />
      <StayConnected />
      <ServiceTimes />
    </>
  );
}
