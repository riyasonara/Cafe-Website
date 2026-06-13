import { CafeEvent } from "@/types";
import { EVENT_IMAGES } from "@/lib/images";

export const events: CafeEvent[] = [
  {
    id: "e1",
    title: "Coffee Cupping Workshop",
    description: "Learn to taste coffee like a professional roaster. We will explore single-origin coffees from Ethiopia, Colombia, and Gesha, grading their acidity, body, and tasting profiles.",
    date: "2026-07-18",
    time: "10:00 AM - 12:00 PM",
    image: EVENT_IMAGES.cupping,
    location: "Velvet Roast Tasting Room",
    capacity: 12,
    price: "$45.00"
  },
  {
    id: "e2",
    title: "Latte Art Masterclass",
    description: "Led by Head Barista James Chen, this hands-on workshop covers milk steaming chemistry, micro-foam creation, and pouring foundational latte art patterns like hearts and rosettas.",
    date: "2026-08-05",
    time: "2:00 PM - 4:00 PM",
    image: EVENT_IMAGES.latteArt,
    location: "Main Espresso Bar",
    capacity: 8,
    price: "$60.00"
  },
  {
    id: "e3",
    title: "Jazz & Coffee Night",
    description: "Enjoy live performances from local jazz quartets while sipping our custom cold brew cocktails and signature drinks. The kitchen will serve special pastry and cheese platters.",
    date: "2026-08-20",
    time: "7:00 PM - 10:00 PM",
    image: EVENT_IMAGES.liveMusic,
    location: "Café Main Lounge",
    capacity: 45,
    price: "Free Entry"
  },
  {
    id: "e4",
    title: "Sustainable Brewing Seminar",
    description: "A panel discussion exploring environmental changes in coffee growing, fair wages in direct-trade agriculture, and simple home practices to reduce brewing waste.",
    date: "2026-09-12",
    time: "6:00 PM - 7:30 PM",
    image: EVENT_IMAGES.brunch,
    location: "Café Main Lounge",
    capacity: 30,
    price: "$10.00"
  }
];
