import Image from "next/image";
import Link from "next/link";
import { vehicles } from "@/data/vehicles";
import { Users } from "lucide-react";

export default function VehicleSection() {
    return (
        <section id="vehicles" className="vehicles-section">
        <div className="container">
            <div className="vehicles-heading">
            <div>
                <span className="section-eyebrow">
                OUR FLEET
                </span>

                <h2>
                Find the Right Vehicle
                <br />
                for Your Bali Journey.
                </h2>
            </div>

            <p>
                From luxury transportation to comfortable
                group travel, discover the right vehicle
                for your journey in Bali.
            </p>
            </div>

            <div className="vehicles-grid">
            {vehicles.map((vehicle) => (
                <article
                className="vehicle-card"
                key={vehicle.id}
                >
                <div className="vehicle-image">
                    <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    sizes="(max-width: 640px) 100vw,
                        (max-width: 1024px) 50vw,
                        33vw"
                    className="vehicle-photo"
                    />
                </div>

                <div className="vehicle-info">
                    <span className="vehicle-category">
                    {vehicle.category}
                    </span>

                    <h3>{vehicle.name}</h3>

                    <div className="vehicle-capacity">
                        <Users size={14} strokeWidth={1.8} />
                        <span>Up to {vehicle.capacity} Passengers</span>
                    </div>

                    <p>{vehicle.description}</p>

                    <Link
                    href={`/vehicles/${vehicle.id}`}
                    className="vehicle-link"
                    >
                    View Details
                    <span>↗</span>
                    </Link>
                </div>
                </article>
            ))}
            </div>
        </div>
        </section>
    );
}
