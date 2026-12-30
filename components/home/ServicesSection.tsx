import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, PlaneTakeoff } from "lucide-react";

const services = [
    {
        id: "private-charter",
        title: "Private Charter",
        description:
        "Rent a private vehicle with a professional driver by the hour or full day, with a flexible itinerary to explore Bali at your own pace.",
        image: "/images/vehicles/alphard/alphard-gwk.jpg",
        imageAlt: "Private luxury vehicle for charter service in Bali",
        icon: Clock3,
        link: "#vehicles",
    },
    {
        id: "airport-transfer",
        title: "Airport Transfer",
        description:
        "Enjoy convenient and punctual airport pickup and drop-off with a comfortable private vehicle and professional local driver.",
        image: "/images/vehicles/hiace/hiace-airport.jpg",
        imageAlt: "Private Toyota Hiace transportation in Bali",
        icon: PlaneTakeoff,
        link: "#contact",
    },
];

export default function ServicesSection() {
    return (
        <section id="services" className="services-section">
        <div className="services-container">
            <div className="services-heading">
            <span className="section-eyebrow">
                OUR SERVICES
            </span>

            <h2>Our Transportation Services</h2>

            <p>
                Reliable and comfortable private transportation
                in Bali, tailored to your travel needs with
                professional local drivers.
            </p>
            </div>

            <div className="services-grid">
            {services.map((service) => {
                const Icon = service.icon;

                return (
                <article
                    className="service-card"
                    key={service.id}
                >
                    <div className="service-image">
                    <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="service-photo"
                    />
                    </div>

                    <div className="service-content">
                    <div className="service-icon">
                        <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <div className="service-details">
                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                        <Link
                        href={service.link}
                        className="service-link"
                        >
                        Learn More
                        <ArrowUpRight size={16} />
                        </Link>
                    </div>
                    </div>
                </article>
                );
            })}
            </div>
        </div>
        </section>
    );
}
