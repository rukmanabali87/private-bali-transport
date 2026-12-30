export type Vehicle = {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    capacity: number;
};

export const vehicles: Vehicle[] = [
    {
        id: "toyota-alphard",
        name: "Toyota Alphard",
        category: "Luxury MPV",
        description:
        "Enjoy a premium private journey with exceptional comfort and elegance.",
        image: "/images/vehicles/alphard.jpg",
        capacity: 6,
    },
    {
        id: "toyota-avanza-veloz",
        name: "Toyota Avanza Veloz",
        category: "Family MPV",
        description:
        "A practical and comfortable choice for family trips around Bali.",
        image: "/images/vehicles/avanza-veloz.jpg",
        capacity: 6,
    },
    {
        id: "mitsubishi-xpander",
        name: "Mitsubishi Xpander",
        category: "Family MPV",
        description:
        "Enjoy spacious seating and comfortable transportation for your journey.",
        image: "/images/vehicles/xpander.jpg",
        capacity: 6,
    },
    {
        id: "toyota-hiace",
        name: "Toyota Hiace Commuter",
        category: "Group Transportation",
        description:
        "An ideal transportation option for group travel and private tours.",
        image: "/images/vehicles/hiace.jpg",
        capacity: 15,
    },
    {
        id: "toyota-agya",
        name: "Toyota Agya",
        category: "Compact Car",
        description:
        "A convenient option for simple and comfortable private transportation.",
        image: "/images/vehicles/agya.jpg",
        capacity: 4,
    },
];
