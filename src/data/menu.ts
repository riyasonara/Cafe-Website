import { MenuItem } from "@/types";
import { MENU_IMAGES } from "@/lib/images";

export const menuCategories = [
  { id: "coffee", label: "Coffee" },
  { id: "cold-drinks", label: "Cold Drinks" },
  { id: "tea", label: "Tea" },
  { id: "breakfast", label: "Breakfast" },
  { id: "desserts", label: "Desserts" },
  { id: "sandwiches", label: "Sandwiches" }
] as const;

export const menuItems: MenuItem[] = [
  {
    id: "m1",
    name: "Espresso",
    description: "Rich and bold single or double shot of our signature house blend coffee.",
    price: 3.50,
    category: "coffee",
    image: MENU_IMAGES.espresso,
    tags: ["Hot", "Strong"],
    isBestseller: false
  },
  {
    id: "m2",
    name: "Americano",
    description: "Espresso shots topped with hot water, creating a light layer of crema.",
    price: 4.00,
    category: "coffee",
    image: MENU_IMAGES.americano,
    tags: ["Hot", "Classic"],
    isBestseller: false
  },
  {
    id: "m3",
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and velvety foam, dusted with cocoa.",
    price: 5.00,
    category: "coffee",
    image: MENU_IMAGES.cappuccino,
    tags: ["Hot", "Creamy"],
    isBestseller: true
  },
  {
    id: "m4",
    name: "Latte",
    description: "Rich espresso in steamed milk, lightly topped with a layer of foam.",
    price: 5.50,
    category: "coffee",
    image: MENU_IMAGES.latte,
    tags: ["Hot", "Smooth"],
    isBestseller: true
  },
  {
    id: "m5",
    name: "Mocha",
    description: "Espresso combined with dark chocolate sauce, steamed milk, and whipped cream.",
    price: 5.50,
    category: "coffee",
    image: MENU_IMAGES.mocha,
    tags: ["Hot", "Sweet"],
    isNew: true
  },
  {
    id: "m6",
    name: "Iced Latte",
    description: "Chilled espresso and milk served over ice, sweetened if desired.",
    price: 5.50,
    category: "cold-drinks",
    image: MENU_IMAGES.icedLatte,
    tags: ["Iced", "Refreshing"],
    isBestseller: true
  },
  {
    id: "m7",
    name: "Cold Brew Reserve",
    description: "Slow-steeped for 20 hours in cold water to bring out smooth, rich chocolate notes.",
    price: 5.00,
    category: "cold-drinks",
    image: MENU_IMAGES.coldBrew,
    tags: ["Iced", "High Caffeine"],
    isBestseller: true
  },
  {
    id: "m8",
    name: "Affogato",
    description: "A scoop of premium vanilla bean gelato drowned in a double shot of hot espresso.",
    price: 6.50,
    category: "cold-drinks",
    image: MENU_IMAGES.affogato,
    tags: ["Sweet", "Dessert-like"],
    isNew: true
  },
  {
    id: "m9",
    name: "Green Tea",
    description: "Organic Japanese sencha green tea, offering a fresh, earthy taste.",
    price: 4.00,
    category: "tea",
    image: MENU_IMAGES.greenTea,
    tags: ["Hot", "Organic"],
    isBestseller: false
  },
  {
    id: "m10",
    name: "Masala Chai",
    description: "A spiced blend of black tea, steamed milk, cardamom, cinnamon, and ginger.",
    price: 4.50,
    category: "tea",
    image: MENU_IMAGES.masalaChai,
    tags: ["Hot", "Spiced"],
    isBestseller: true
  },
  {
    id: "m11",
    name: "Earl Grey",
    description: "Classic black tea infused with premium bergamot orange essential oils.",
    price: 4.00,
    category: "tea",
    image: MENU_IMAGES.earlGrey,
    tags: ["Hot", "Classic"],
    isBestseller: false
  },
  {
    id: "m12",
    name: "Croissant",
    description: "Butter-laminated, flaky, and golden-brown French pastry, baked fresh daily.",
    price: 4.50,
    category: "breakfast",
    image: MENU_IMAGES.croissant,
    tags: ["Fresh", "Buttery"],
    isBestseller: true
  },
  {
    id: "m13",
    name: "Pancakes",
    description: "Three fluffy buttermilk pancakes served with organic maple syrup and fresh berries.",
    price: 8.50,
    category: "breakfast",
    image: MENU_IMAGES.pancakes,
    tags: ["Sweet", "Filling"],
    isNew: false
  },
  {
    id: "m14",
    name: "Avocado Toast",
    description: "Smashed Haas avocado, cherry tomatoes, and microgreens on toasted artisanal sourdough.",
    price: 9.50,
    category: "breakfast",
    image: MENU_IMAGES.avocadoToast,
    tags: ["Healthy", "Vegetarian"],
    isBestseller: true
  },
  {
    id: "m15",
    name: "Cheesecake",
    description: "Creamy New York style cheesecake with a graham cracker crust and raspberry coulis.",
    price: 7.00,
    category: "desserts",
    image: MENU_IMAGES.cheesecake,
    tags: ["Sweet", "Rich"],
    isBestseller: false
  },
  {
    id: "m16",
    name: "Brownie",
    description: "Fudgy double chocolate brownie served warm with a scoop of vanilla ice cream.",
    price: 5.50,
    category: "desserts",
    image: MENU_IMAGES.brownie,
    tags: ["Sweet", "Warm"],
    isNew: false
  },
  {
    id: "m17",
    name: "Tiramisu",
    description: "Classic Italian dessert made of coffee-dipped ladyfingers and mascarpone cream.",
    price: 7.50,
    category: "desserts",
    image: MENU_IMAGES.tiramisu,
    tags: ["Sweet", "Coffee-flavored"],
    isBestseller: true
  },
  {
    id: "m18",
    name: "Club Sandwich",
    description: "Smoked turkey breast, crispy bacon, lettuce, tomato, and herb mayo on toasted wheat toast.",
    price: 10.50,
    category: "sandwiches",
    image: MENU_IMAGES.clubSandwich,
    tags: ["Savory", "Filling"],
    isBestseller: true
  },
  {
    id: "m19",
    name: "Veggie Sandwich",
    description: "Grilled zucchini, bell peppers, eggplant, and pesto sauce on artisanal focaccia bread.",
    price: 9.00,
    category: "sandwiches",
    image: MENU_IMAGES.veggieSandwich,
    tags: ["Vegetarian", "Healthy"],
    isNew: true
  }
];
