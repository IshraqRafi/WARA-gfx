import MainLayout from "@/components/layout/MainLayout";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Web from "@/components/sections/Web";
import Audit from "@/components/sections/Audit";
import Founders from "@/components/sections/Founders";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <Services />
      <Work />
      <Web />
      <Audit />
      <Founders />
      <Contact />
    </MainLayout>
  );
}
