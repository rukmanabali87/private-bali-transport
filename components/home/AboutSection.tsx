import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    UserRound,
    CarFront,
    ShieldCheck,
} from "lucide-react";

const benefits = [
    {
        icon: UserRound,
        title: "Professional",
        subtitle: "Local Drivers",
    },
    {
        icon: CarFront,
        title: "Comfortable",
        subtitle: "Vehicles",
    },
    {
        icon: ShieldCheck,
        title: "Reliable",
        subtitle: "Service",
    },
];

export default function AboutSection() {
    return (
        <section id="about" className="about-section">
        <div className="about-container">
            <div className="about-image">
            <Image
                src="/images/vehicles/alphard/alphard-bali.jpg"
                alt="Private Bali Transport vehicle"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="about-photo"
            />

            <div className="about-image-label">
                <span>PRIVATE BALI TRANSPORT</span>
                <p>Discover Bali with Comfort</p>
            </div>
            </div>

            <div className="about-content">
            <span className="section-eyebrow">ABOUT US</span>

            <h2>
                Your Journey,
                <br />
                <span>Our Priority.</span>
            </h2>

            <p className="about-description">
                Private Bali Transport provides reliable,
                comfortable, and professional transportation
                services across Bali. With experienced local
                drivers and well-maintained vehicles, we are
                committed to making your journey safe,
                convenient, and truly enjoyable.
            </p>

            <div className="about-benefits">
                {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                    <div
                    className="about-benefit"
                    key={benefit.title}
                    >
                    <Icon size={29} strokeWidth={1.6} />

                    <strong>{benefit.title}</strong>
                    <span>{benefit.subtitle}</span>
                    </div>
                );
                })}
            </div>

            <Link href="/about" className="about-link">
                Discover Our Story
                <ArrowUpRight size={16} />
            </Link>
            </div>
        </div>
        </section>
    );
}
