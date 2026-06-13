import { BlogPost } from "@/types";
import { AVATARS, BLOG_IMAGES } from "@/lib/images";

export const blogPosts: BlogPost[] = [
  {
    slug: "the-art-of-espresso",
    title: "The Art of Espresso: Crafting the Perfect Extraction",
    excerpt: "Discover the precise science, temperature controls, and sensory mastery that go into pulling our signature double shots.",
    content: `Pulling the perfect shot of espresso is a beautiful intersection of science and sensory intuition. It begins with the bean—our house blend is a meticulous selection of Arabica beans sourced from ethically managed estates in Ethiopia and Colombia. Once roasted to a medium-dark profile, the beans are ground immediately before brewing to ensure the volatile aromatic oils remain intact.

The next step is the grind itself. Even a micro-variation in the grind particle size can lead to under-extraction (making the espresso sour and thin) or over-extraction (resulting in a bitter, burnt taste). Our baristas calibrate the grinders multiple times a day, adjusting for humidity and temperature variations in the room. The target is a fine, sand-like consistency that allows hot water to flow through at the optimal rate.

Water temperature and pressure are the next critical variables. We use customized La Marzocco espresso machines configured to maintain a stable water temperature of 200°F (93°C) and a steady pressure of 9 bars. When the hot water penetrates the tightly tamped coffee bed, it extracts the soluble solids, caramelizing the sugars and emulsifying the natural oils into the iconic hazelnut-colored crema.

A perfect extraction takes between 25 and 30 seconds, yielding approximately 2 ounces of liquid gold. Our baristas look for a steady, warm honey-like flow. The resulting shot is rich, full-bodied, and carries distinct notes of dark chocolate, toasted caramel, and a sweet citrus finish. Next time you enjoy a Velvet Roast espresso, take a moment to savor the layers of craftsmanship in every sip.`,
    featuredImage: BLOG_IMAGES.espresso,
    author: {
      name: "James Chen",
      avatar: AVATARS.a02,
      role: "Head Barista"
    },
    date: "2026-05-15",
    readTime: "4 min read",
    tags: ["Espresso", "Brewing Guide", "Coffee Science"]
  },
  {
    slug: "single-origin-journey",
    title: "Journey to the Source: Sourcing Sustainable Single-Origin Coffee",
    excerpt: "Join us as we recount our trip to the high-altitude farms of Gesha, Ethiopia, and learn what makes single-origin beans so special.",
    content: `Our commitment to quality starts at the roots. Last month, our green coffee buyer traveled to the Gesha region in southwestern Ethiopia—an area famous for producing some of the most complex and sought-after coffee beans in the world. Sourcing single-origin coffee is about more than finding great flavor; it's about establishing long-term, direct-trade relationships with the families who cultivate these crops.

At altitudes exceeding 6,500 feet, the coffee cherries ripen slowly, allowing the sugars within the fruit to concentrate and develop. Walking through the shaded forest canopy, we witnessed the meticulous selective harvesting process where only the deep-red, perfectly ripe cherries are hand-picked. This labor-intensive selection ensures that no unripe or defective beans make it into our processing channels.

Once harvested, the processing method shapes the bean's final flavor profile. During our visit, we selected a washed lot that undergoes a clean fermentation process, highlighting the bean's natural acidity and floral aromatics. The beans are dried slowly on raised African beds for two weeks, shielded from the harsh midday sun to ensure uniform moisture levels.

Sourcing direct-trade coffee allows us to pay premiums far above fair-trade minimums directly to the farmers, supporting sustainable agricultural practices and local community infrastructure. When we roast these Gesha beans in our café, we roast them lightly to preserve their unique terroir—expect a cup bursting with notes of jasmine, bergamot, and a clean, tea-like body.`,
    featuredImage: BLOG_IMAGES.origin,
    author: {
      name: "Elena Rodriguez",
      avatar: AVATARS.a01,
      role: "Founder & Head Roaster"
    },
    date: "2026-06-02",
    readTime: "6 min read",
    tags: ["Sourcing", "Single-Origin", "Ethiopia"]
  },
  {
    slug: "perfect-morning-routine",
    title: "Cultivating Your Perfect Morning Coffee Ritual",
    excerpt: "How slowing down and focusing on the process of manual brewing can transform your morning routine into a meditative ritual.",
    content: `In our fast-paced world, the morning coffee routine is often a rushed afterthought—a quick button press on a pod machine while checking emails. At Velvet Roast, we believe the act of preparing coffee can be a powerful, grounding ritual. Manual brewing methods, such as the pour-over, invite us to slow down, engage our senses, and start the day with intention.

The ritual begins with the grinder. Manual coffee preparation encourages us to take in the visual and olfactory changes of the beans. Weighing your coffee on a digital scale (we recommend a 1:16 coffee-to-water ratio) and grinding it fresh instantly fills your kitchen with a rich, welcoming aroma. This sensory cue signals to your brain that it is time to transition into the day.

Brewing a V60 pour-over requires focus. As you slowly pour water heated to 205°F in concentric circles, you watch the coffee 'bloom' as it releases carbon dioxide gas. This step requires patience, letting the coffee expand for 30 seconds before continuing the pour. The rhythmic motion of pouring, watching the water draw down, and listening to the soft drips is inherently calming—a mini-meditation before the day's demands begin.

By turning coffee preparation into a ritual, you change your relationship with the beverage. It ceases to be a simple caffeine delivery system and becomes a rewarding experience that you crafted with your own hands. We encourage you to set aside 10 minutes tomorrow morning, leave your phone in the other room, and enjoy the peaceful craft of manual brewing.`,
    featuredImage: BLOG_IMAGES.morning,
    author: {
      name: "James Chen",
      avatar: AVATARS.a02,
      role: "Head Barista"
    },
    date: "2026-06-08",
    readTime: "3 min read",
    tags: ["Morning Routine", "Pour-Over", "Mindfulness"]
  },
  {
    slug: "sustainable-coffee",
    title: "From Bean to Cup: Our Commitment to Sustainability",
    excerpt: "From biodegradable cups to compostable coffee grinds, explore the steps we are taking to minimize our environmental footprint.",
    content: `The coffee industry faces significant challenges from climate change and environmental degradation. At Velvet Roast, we recognize that our operations have an impact, and we believe it is our responsibility to implement sustainable solutions at every level of our business—from the agricultural sourcing in South America to the disposal of waste in our downtown café.

Our sustainability journey starts at the farm. We partner exclusively with importers who practice agroforestry—growing coffee crops under a canopy of diverse native trees. This shade-grown method preserves local biodiversity, prevents soil erosion, and eliminates the need for synthetic fertilizers. While shade-grown farms yield fewer bags per acre, the resulting beans are of higher quality and the farm remains ecologically resilient.

Inside our shop, we have taken strict measures to eliminate single-use plastics. Our takeaway cups and lids are certified 100% biodegradable, made from plant-based PLA materials that decompose in industrial composting facilities. We offer a 10% discount to any customer who brings their own reusable cup, a initiative that has already prevented over 15,000 single-use cups from entering local landfills this year.

Furthermore, we do not throw away our spent espresso grinds. We partner with a local community garden network, supplying them with nitrogen-rich coffee waste to fertilize community agricultural beds. We believe in circular economies and are constantly looking for creative ways to repurpose our waste. Savoring your favorite coffee tastes even better when you know the planet was respected at every step.`,
    featuredImage: BLOG_IMAGES.sustainable,
    author: {
      name: "Elena Rodriguez",
      avatar: AVATARS.a01,
      role: "Founder & Head Roaster"
    },
    date: "2026-06-10",
    readTime: "5 min read",
    tags: ["Sustainability", "Eco-friendly", "Direct Trade"]
  }
];
