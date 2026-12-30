import Link from "next/link";

import VehicleSection from "@/components/home/VehicleSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content container">
          <span className="hero-eyebrow">
            PRIVATE TRANSPORTATION IN BALI
          </span>

          <h1>
            Discover Bali
            <br />
            in <span>Comfort & Style.</span>
          </h1>

          <p>
            Experience Bali with comfortable private
            transportation and professional local drivers.
            Your journey, your way.
          </p>

          <div className="hero-actions">
            <Link href="/vehicles" className="hero-primary-btn">
              Explore Our Vehicles
              <span>↗</span>
            </Link>

            <Link href="/services" className="hero-secondary-btn">
              Discover Our Services
            </Link>
          </div>

          <div className="hero-bottom">
            <span>PRIVATE CHARTER</span>
            <span className="hero-bottom-divider" />
            <span>AIRPORT TRANSFER</span>
            <span className="hero-bottom-divider" />
            <span>PROFESSIONAL DRIVERS</span>
          </div>
        </div>
      </section>

      <VehicleSection />

      <ServicesSection />

      <AboutSection />
    </main>
  );
}
