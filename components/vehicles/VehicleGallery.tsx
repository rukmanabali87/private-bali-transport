"use client";

import Image from "next/image";
import { useState } from "react";

type VehicleGalleryProps = {
    images: string[];
    vehicleName: string;
};

export default function VehicleGallery({
    images,
    vehicleName,
}: VehicleGalleryProps) {
    const [activeImage, setActiveImage] = useState(0);

    return (
        <div className="vehicle-detail-gallery">
            <div className="vehicle-detail-main-image">
                <Image
                    src={images[activeImage]}
                    alt={`${vehicleName} - Photo ${activeImage + 1}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 65vw"
                />
            </div>

            {images.length > 1 && (
                <div className="vehicle-detail-thumbnails">
                    {images.map((image, index) => (
                        <button
                            key={image}
                            type="button"
                            className={`vehicle-detail-thumbnail ${
                                activeImage === index ? "active" : ""
                            }`}
                            onClick={() => setActiveImage(index)}
                            aria-label={`View photo ${index + 1}`}
                            aria-pressed={activeImage === index}
                        >
                            <Image
                                src={image}
                                alt={`${vehicleName} thumbnail ${index + 1}`}
                                fill
                                sizes="120px"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
