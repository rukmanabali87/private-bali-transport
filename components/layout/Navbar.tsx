"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Our Vehicles", href: "/vehicles" },
    { label: "Services", href: "/services" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header">
        <nav className="navbar container">
            <Link href="/" className="navbar-logo">
            <span className="logo-mark">P</span>
            <span className="logo-text">
                PRIVATE
                <strong>BALI TRANSPORT</strong>
            </span>
            </Link>

            <div className="navbar-links">
            {navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                {item.label}
                </Link>
            ))}
            </div>

            <Link href="/vehicles" className="navbar-cta">
            Book Now
            <span aria-hidden="true">↗</span>
            </Link>

            <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            >
            {menuOpen ? "✕" : "☰"}
            </button>
        </nav>

        {menuOpen && (
            <div className="mobile-menu">
            {navigation.map((item) => (
                <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                >
                {item.label}
                </Link>
            ))}

            <Link
                href="/vehicles"
                className="mobile-menu-cta"
                onClick={() => setMenuOpen(false)}
            >
                Book Now
            </Link>
            </div>
        )}
        </header>
    );
}
