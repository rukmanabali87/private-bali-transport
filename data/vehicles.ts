export type Vehicle = {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    gallery: string[];
    capacity: number;
};

export const vehicles: Vehicle[] = [
    {
        id: "toyota-alphard",
        name: "Toyota Alphard",
        category: "Luxury MPV",
        description:
            "Enjoy a premium private journey with exceptional comfort and elegance.",
        image: "/images/vehicles/alphard/alphard.jpg",
        gallery: [
            "/images/vehicles/alphard/alphard.jpg",
            "/images/vehicles/alphard/alphard-side-view.jpg",
            "/images/vehicles/alphard/alphard-back-side-view.jpg",
            "/images/vehicles/alphard/alphard-seat.jpg",
        ],
        capacity: 6,
    },
    {
        id: "toyota-avanza-veloz",
        name: "Toyota Avanza Veloz",
        category: "Family MPV",
        description:
            "A practical and comfortable choice for family trips around Bali.",
        image: "/images/vehicles/avanza/avanza-veloz.jpg",
        gallery: [
            "/images/vehicles/avanza/avanza-veloz.jpg",
            "/images/vehicles/avanza/avanza-side-view.jpg",
            "/images/vehicles/avanza/avanza-back-side-view.jpg",
            "/images/vehicles/avanza/avanza-seat.jpg",
        ],
        capacity: 6,
    },
    {
        id: "mitsubishi-xpander",
        name: "Mitsubishi Xpander",
        category: "Family MPV",
        description:
            "Enjoy spacious seating and comfortable transportation for your journey.",
        image: "/images/vehicles/xpander/xpander.jpg",
        gallery: [
            "/images/vehicles/xpander/xpander.jpg",
            "/images/vehicles/xpander/xpander-side-view.jpg",
            "/images/vehicles/xpander/xpander-back-side-view.jpg",
            "/images/vehicles/xpander/xpander-seat.jpg",
        ],
        capacity: 6,
    },
    {
        id: "toyota-hiace",
        name: "Toyota Hiace Commuter",
        category: "Group Transportation",
        description:
            "An ideal transportation option for group travel and private tours.",
        image: "/images/vehicles/hiace/hiace.jpg",
        gallery: [
            "/images/vehicles/hiace/hiace.jpg",
            "/images/vehicles/hiace/hiace-side-view.jpg",
            "/images/vehicles/hiace/hiace-back-side-view.jpg",
            "/images/vehicles/hiace/hiace-seat.jpg",
        ],
        capacity: 15,
    },
    {
        id: "toyota-agya",
        name: "Toyota Agya",
        category: "Compact Car",
        description:
            "A convenient option for simple and comfortable private transportation.",
        image: "/images/vehicles/agya/agya.jpg",
        gallery: [
            "/images/vehicles/agya/agya.jpg",
            "/images/vehicles/agya/agya-side-view.jpg",
            "/images/vehicles/agya/agya-back-side-view.jpg",
            "/images/vehicles/agya/agya-seat.jpg",
        ],
        capacity: 4,
    },
];
