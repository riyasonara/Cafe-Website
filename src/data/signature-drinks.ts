import { SignatureDrink } from "@/types";
import { SIGNATURE_IMAGES } from "@/lib/images";

export const signatureDrinks: SignatureDrink[] = [
  {
    id: "s1",
    name: "Velvet Latte",
    tagline: "Smooth as Silk",
    description: "A signature recipe combining double-shot espresso, steamed milk, and a delicate touch of Madagascar vanilla bean syrup, topped with edible gold leaf.",
    story: "Created by our founder, the Velvet Latte was designed to embody the luxurious comfort of a cozy morning. Each cup represents our dedication to finding the perfect harmony of premium vanilla and rich, earthy espresso.",
    image: SIGNATURE_IMAGES.velvet,
    ingredients: ["Signature Espresso Blend", "Steamed Whole Milk", "Madagascar Vanilla Bean", "Edible 24k Gold Flakes"],
    color: "var(--brand)"
  },
  {
    id: "s2",
    name: "Hazelnut Dream",
    tagline: "Nutty Perfection",
    description: "A decadent combination of dark roasted hazelnut praline, double-shot espresso, and steamed milk, finished with a crown of crushed caramelized hazelnuts.",
    story: "Inspired by the autumn harvests, the Hazelnut Dream was crafted to bring warmth and a satisfying crunch. The roasted hazelnut syrup is made in-house weekly to preserve its fresh, rich aroma.",
    image: SIGNATURE_IMAGES.cold,
    ingredients: ["Dark Espresso Blend", "House-made Hazelnut Praline", "Steamed Oat Milk", "Caramelized Hazelnut Crunch"],
    color: "var(--accent)"
  },
  {
    id: "s3",
    name: "Midnight Mocha",
    tagline: "Dark Indulgence",
    description: "An intense, premium mocha crafted with 72% single-origin dark chocolate, espresso, steamed milk, and dusted with black cocoa powder.",
    story: "For the chocolate purists, the Midnight Mocha explores the darker side of luxury. We pair chocolate sourced directly from Ecuadorian farms with our robust espresso for a bold, bittersweet complexity.",
    image: SIGNATURE_IMAGES.mocha,
    ingredients: ["Single-Origin Espresso", "72% Ecuadorian Dark Chocolate", "Steamed Milk", "Black Cocoa Powder Dusting"],
    color: "var(--espresso)"
  },
  {
    id: "s4",
    name: "Cinnamon Bliss",
    tagline: "Warm Embrace",
    description: "A comforting blend of espresso, steamed almond milk, raw honey, and organic Ceylon cinnamon, served with a cinnamon bark stirrer.",
    story: "Cinnamon Bliss was born from our search for a natural, comforting energy boost. The combination of honey and real Ceylon cinnamon creates a warm spiced sweetness that lingers beautifully.",
    image: SIGNATURE_IMAGES.espresso,
    ingredients: ["Signature Espresso Blend", "Organic Ceylon Cinnamon", "Steamed Almond Milk", "Raw Wildflower Honey"],
    color: "var(--brand)"
  }
];
