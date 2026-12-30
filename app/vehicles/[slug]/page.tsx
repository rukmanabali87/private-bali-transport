import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
    Users,
    ArrowLeft,
    ArrowUpRight,
    UserRoundCheck,
    CarFront,
    BriefcaseBusiness,
} from "lucide-react";

import { vehicles } from "@/data/vehicles";
import VehicleGallery from "@/components/vehicles/VehicleGallery";

type VehiclePageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return vehicles.map((vehicle) => ({
        slug: vehicle.id,
    }));
}

export async function generateMetadata({
    params,
}: VehiclePageProps) {
    const { slug } = await params;

    const vehicle = vehicles.find(
        (item) => item.id === slug
    );

    if (!vehicle) {
        return {
            title: "Vehicle Not Found",
        };
    }

    return {
        title: vehicle.name,
        description: vehicle.description,
    };
}

// Komponen yang membaca params
async function VehicleDetailContent({
    params,
}: VehiclePageProps) {
    const { slug } = await params;

    const vehicle = vehicles.find(
        (item) => item.id === slug
    );

    if (!vehicle) {
        notFound();
    }

    return (
        <main className="vehicle-detail-page">
            <div className="container">

                <div className="vehicle-detail-breadcrumb">
                    <Link href="/">Home</Link>
                    <span>/</span>
                    <Link href="/#vehicles">Vehicles</Link>
                    <span>/</span>
                    <span>{vehicle.name}</span>
                </div>

                <div className="vehicle-detail-heading">
                    <div>
                        <span className="section-eyebrow">
                            {vehicle.category}
                        </span>

                        <h1>{vehicle.name}</h1>

                        <div className="vehicle-detail-capacity">
                            <Users size={17} />
                            <span>
                                Up to {vehicle.capacity} Passengers
                            </span>
                        </div>
                    </div>

                    <Link
                        href="/#vehicles"
                        className="vehicle-back-link"
                    >
                        <ArrowLeft size={16} />
                        Back to Vehicles
                    </Link>
                </div>

                <div className="vehicle-detail-layout">
                    <div className="vehicle-detail-content">
                        <VehicleGallery
                            images={vehicle.gallery}
                            vehicleName={vehicle.name}
                        />

                        <section className="vehicle-detail-description">
                            <span className="section-eyebrow">
                                ABOUT THIS VEHICLE
                            </span>

                            <h2>
                                Travel Around Bali in Comfort
                            </h2>

                            <p>{vehicle.description}</p>
                        </section>

                        <section className="vehicle-features-section">
                            <span className="section-eyebrow">
                                YOUR JOURNEY EXPERIENCE
                            </span>

                            <h2>Comfortable Travel, Every Time.</h2>

                            <p className="vehicle-features-intro">
                                Enjoy a convenient and comfortable journey
                                around Bali with our private transportation service.
                            </p>

                            <div className="vehicle-features-grid">

                                <div className="vehicle-feature-item">
                                    <div className="vehicle-feature-icon">
                                        <UserRoundCheck size={22} />
                                    </div>

                                    <h3>Professional Driver</h3>

                                    <p>
                                        Travel with a professional local driver
                                        who will assist you throughout your journey.
                                    </p>
                                </div>

                                <div className="vehicle-feature-item">
                                    <div className="vehicle-feature-icon">
                                        <CarFront size={22} />
                                    </div>

                                    <h3>Private Transportation</h3>

                                    <p>
                                        Enjoy a private vehicle exclusively
                                        for you and your travel companions.
                                    </p>
                                </div>

                                <div className="vehicle-feature-item">
                                    <div className="vehicle-feature-icon">
                                        <BriefcaseBusiness size={22} />
                                    </div>

                                    <h3>Luggage Information</h3>

                                    <p>
                                        Luggage capacity depends on the vehicle
                                        and number of passengers. Contact our team
                                        to confirm your luggage requirements.
                                    </p>
                                </div>

                            </div>
                        </section>
                    </div>

                    <aside className="vehicle-booking-card">
                        <span className="section-eyebrow">
                            PLAN YOUR JOURNEY
                        </span>

                        <h2>Travel Bali Your Way</h2>

                        <p>
                            Choose a comfortable private
                            transportation service for your
                            journey around Bali.
                        </p>

                        <div className="vehicle-booking-services">
                            <div>
                                <span>01</span>
                                <div>
                                    <strong>Private Charter</strong>
                                    <p>
                                        Flexible transportation
                                        based on your schedule.
                                    </p>
                                </div>
                            </div>

                            <div>
                                <span>02</span>
                                <div>
                                    <strong>Airport Transfer</strong>
                                    <p>
                                        Convenient pickup and
                                        drop-off service.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Link
                            href={`/booking?vehicle=${vehicle.id}`}
                            className="vehicle-booking-button"
                        >
                            Book This Vehicle
                            <ArrowUpRight size={18} />
                        </Link>

                        <small>
                            Need assistance? Contact our team
                            for more information.
                        </small>
                    </aside>
                </div>
            </div>
        </main>
    );
}

// Page utama dengan Suspense
export default function VehicleDetailPage({
    params,
}: VehiclePageProps) {
    return (
        <Suspense fallback={
            <div className="vehicle-detail-page">
                <div className="container">
                    Loading vehicle details...
                </div>
            </div>
        }>
            <VehicleDetailContent params={params} />
        </Suspense>
    );
}