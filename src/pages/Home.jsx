import React from "react";
import PamidorHero from "../components/Pamidor/PamidorHero";
import HomeIntroduction from "../components/HomeSections/HomeIntroduction";
import HomeTechStack from "../components/HomeSections/HomeTechStack";
import FeaturedWork from "../components/HomeSections/FeaturedWork";
import ClientExperience from "../components/HomeSections/ClientExperience";
import HomeServices from "../components/HomeSections/HomeServices";
import SocialHighlights from "../components/HomeSections/SocialHighlights";
import FinalCTA from "../components/HomeSections/FinalCTA";

export default function Home() {
  return (
    <main className="w-full relative">
      {/* 1. Hero Section */}
      <PamidorHero />

      {/* 2. Professional Introduction */}
      <HomeIntroduction />

      {/* 3. Technical Expertise Overview */}
      <HomeTechStack />

      {/* 4. Featured Projects */}
      <FeaturedWork />

      {/* 5. Professional Experience Overview */}
      <ClientExperience />

      {/* 6. What I Do */}
      <HomeServices />

      {/* 7. GitHub / LinkedIn Highlights */}
      <SocialHighlights />

      {/* 8. Call To Action */}
      <FinalCTA />
    </main>
  );
}
