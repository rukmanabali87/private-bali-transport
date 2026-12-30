import Link from "next/link";
import CurrentYear from "@/components/layout/CurrentYear";

import {
    MapPin,
    Mail,
    Phone,
    ArrowUpRight,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Our Vehicles", href: "/vehicles" },
    { label: "Our Services", href: "/services" },
    { label: "About Us", href: "/about" },
];

const services = [
    { label: "Private Charter", href: "/services/private-charter" },
    { label: "Airport Transfer", href: "/services/airport-transfer" },
];

export default function Footer() {
    return (
        <footer className="site-footer">
        <div className="footer-main container">
            <div className="footer-brand">
            <Link href="/" className="footer-logo">
                <span className="footer-logo-mark">P</span>
                <span className="footer-logo-text">
                PRIVATE
                <strong>BALI TRANSPORT</strong>
                </span>
            </Link>

            <p>
                Discover Bali with comfort and confidence.
                Enjoy seamless private transportation with
                professional local drivers.
            </p>

            <span className="footer-tagline">
                YOUR JOURNEY, OUR PRIORITY.
            </span>
            </div>

            <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
                {quickLinks.map((item) => (
                <li key={item.href}>
                    <Link href={item.href}>
                    {item.label}
                    </Link>
                </li>
                ))}
            </ul>
            </div>

            <div className="footer-column">
            <h3>Our Services</h3>
            <ul>
                {services.map((item) => (
                <li key={item.href}>
                    <Link href={item.href}>
                    {item.label}
                    </Link>
                </li>
                ))}
            </ul>
            </div>

            <div className="footer-column footer-contact">
            <h3>Contact Us</h3>

            <a href="https://wa.me/YOUR_WHATSAPP_NUMBER">
                <Phone size={16} />
                <span>WhatsApp</span>
                <ArrowUpRight size={14} />
            </a>

            <a href="mailto:YOUR_EMAIL_ADDRESS">
                <Mail size={16} />
                <span>Email Us</span>
                <ArrowUpRight size={14} />
            </a>

            <div className="footer-location">
                <MapPin size={16} />
                <span>Bali, Indonesia</span>
            </div>
            </div>
        </div>

        <div className="footer-bottom">
            <div className="container footer-bottom-inner">
            <p>
                © <CurrentYear /> Private Bali Transport.
                All rights reserved.
            </p>

            <Link href="/privacy-policy">
                Privacy Policy
            </Link>
            </div>
        </div>
        </footer>
    );
}
