import { Benefits } from "./components/Benefits";
import { BookingSteps } from "./components/BookingSteps";
import { Faq } from "./components/Faq";
import { FeatureStrip } from "./components/FeatureStrip";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Rooms } from "./components/Rooms";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeatureStrip />
        <Gallery />
        <Rooms />
        <Benefits />
        <BookingSteps />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
