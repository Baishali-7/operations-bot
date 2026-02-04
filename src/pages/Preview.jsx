import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/Hero";
import WorkflowSimulator from "../components/Workflow";
import CompetitiveComparison from "../components/Comparison";
import { FeaturesSection } from "../components/Feature";
import { InfrastructureSection } from "../components/Location";
import { ContactSection } from "../components/Contact";
import Footer from "../components/Footer";

const Preview = () => {
  return (
    <div>
      <Header />
      <HeroSection />

      <WorkflowSimulator />
      <FeaturesSection />
      <CompetitiveComparison />
      <InfrastructureSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Preview;
