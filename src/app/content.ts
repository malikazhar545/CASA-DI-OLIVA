export const site = {
  name: "Casa di Oliva",
  descriptor: "Italian Trattoria",
  notice: "Design concept — sample content.",
  previewTitle: "An invitation to imagine.",
  previewMessage: "This is an initial design preview, not the final website. We can refine the layout, colors, images, content, and features according to your preferences and requirements.",
  contact: { address: "", phone: "", email: "", mapUrl: "" },
  socials: [] as { label: string; url: string }[],
  currency: { symbol: "$", confirmed: false },
  timezone: "",
  directions: "",
  parking: "",
  accessibility: "",
};

export const paths = {
  home: "/",
  about: "/about-us",
  menu: "/menu",
  banquet: "/banquet-facility",
  gallery: "/gallery",
  catering: "/catering",
  contact: "/contact-us",
  hours: "/visiting-hours",
  booking: "/online-booking",
  kit: "/menu-kit",
};

export const nav = [
  { label: "Home", to: paths.home },
  { label: "About Us", to: paths.about },
  { label: "Menu", to: paths.menu },
  {
    label: "Gatherings",
    children: [
      { label: "Banquet Facility", to: paths.banquet },
      { label: "Catering", to: paths.catering },
    ],
  },
  { label: "Gallery", to: paths.gallery },
  {
    label: "Visit",
    children: [
      { label: "Contact Us", to: paths.contact },
      { label: "Visiting Hours", to: paths.hours },
      { label: "Menu Kit", to: paths.kit },
    ],
  },
];

const afternoon = "12:00–3:00 pm";
export const hours: { day: string; lunch?: string; dinner?: string }[] = [
  { day: "Monday" },
  { day: "Tuesday", dinner: "5:00–10:00 pm" },
  { day: "Wednesday", dinner: "5:00–10:00 pm" },
  { day: "Thursday", dinner: "5:00–10:00 pm" },
  { day: "Friday", lunch: afternoon, dinner: "5:00–10:00 pm" },
  { day: "Saturday", lunch: afternoon, dinner: "5:00–10:00 pm" },
  { day: "Sunday", lunch: afternoon, dinner: "5:00–9:00 pm" },
];
function serviceDays(service: "lunch" | "dinner") {
  const ranges: string[][] = [];
  hours.forEach((day, index) => {
    if (!day[service]) return;
    const short = day.day.slice(0, 3);
    if (hours[index - 1]?.[service]) ranges[ranges.length - 1].push(short);
    else ranges.push([short]);
  });
  return ranges
    .map((days) => (days.length === 1 ? days[0] : `${days[0]}–${days[days.length - 1]}`))
    .join(", ");
}
const dinnerDays = serviceDays("dinner");
const lunchDays = serviceDays("lunch");
export const shortHours =
  [dinnerDays && `${dinnerDays} dinner`, lunchDays && `${lunchDays} lunch`]
    .filter(Boolean)
    .join(" · ") || "Schedule to be confirmed";
export const hoursNotice = `Sample hours · ${site.timezone || "Timezone to be confirmed"}`;
export const dateSlots = [
  { time: "5:00 pm", unavailable: false },
  { time: "5:45 pm", unavailable: false },
  { time: "6:30 pm", unavailable: true },
  { time: "7:15 pm", unavailable: false },
  { time: "8:00 pm", unavailable: false },
  { time: "8:45 pm", unavailable: false },
];

export const photos = {
  hero: "Pappardelle with slow-cooked ragù on an earthenware plate",
  hands: "Hands shaping fresh pasta on a flour-dusted wooden bench",
  burrata: "Burrata with ripe tomatoes and fresh basil",
  ragu: "Pappardelle ribbons tossed with beef ragù and Parmigiano",
  margherita: "Margherita pizza with a blistered crust and basil leaves",
  "long-table": "A long table set for dinner beside arched trattoria windows",
  platters: "Olives, bread, peppers and cheeses on shared antipasti platters",
  "window-table": "A small table for two in the afternoon light",
  "pouring-wine": "Wine being poured at an intimate dinner gathering",
  ingredients: "Ripe tomatoes, basil, olive oil and fresh pasta on a kitchen bench",
  dough: "A cook stretching pizza dough over a floured table",
  tiramisu: "A slice of tiramisù dusted with cocoa, beside an espresso",
  "candle-table": "Candles and flowers along a linen-covered celebration table",
  tagliatelle: "Fresh nests of tagliatelle on a wooden board",
  bar: "An amber-lit trattoria bar with warm plaster walls",
};
export type PhotoKey = keyof typeof photos;
export const imageUrl = (key: PhotoKey) => `${import.meta.env.BASE_URL}photos/${key}.webp`;
export const galleryCategories = ["All", "Food", "Interiors", "Celebrations", "Kitchen"] as const;
export type GalleryItem = {
  photo: PhotoKey;
  caption: string;
  category: Exclude<(typeof galleryCategories)[number], "All">;
};
export const gallery: GalleryItem[] = [
  { photo: "ragu", caption: "Pappardelle al Ragù", category: "Food" },
  { photo: "long-table", caption: "The long table", category: "Interiors" },
  { photo: "hands", caption: "Pasta by hand", category: "Kitchen" },
  { photo: "pouring-wine", caption: "A toast with friends", category: "Celebrations" },
  { photo: "burrata", caption: "Burrata & heirloom tomatoes", category: "Food" },
  { photo: "window-table", caption: "A table by the window", category: "Interiors" },
  { photo: "candle-table", caption: "Gathering by candlelight", category: "Celebrations" },
  { photo: "dough", caption: "Stretching the dough", category: "Kitchen" },
  { photo: "margherita", caption: "Margherita from the oven", category: "Food" },
  { photo: "bar", caption: "The glow of the bar", category: "Interiors" },
  { photo: "tagliatelle", caption: "Fresh ribbons of tagliatelle", category: "Kitchen" },
  { photo: "tiramisu", caption: "Tiramisù and espresso", category: "Food" },
  { photo: "platters", caption: "Antipasti for the table", category: "Food" },
  { photo: "ingredients", caption: "A few good ingredients", category: "Kitchen" },
];

export const categories = [
  "Antipasti",
  "Pasta",
  "Pizza",
  "Mains",
  "Desserts",
  "Beverages",
] as const;
export type Category = (typeof categories)[number];
export type Dish = {
  name: string;
  description: string;
  price: number;
  category: Category;
  vegetarian?: boolean;
  plantBased?: boolean;
  unavailable?: boolean;
  photo?: PhotoKey;
};
export const dishes: Dish[] = [
  {
    category: "Antipasti",
    name: "Burrata & Heirloom Tomatoes",
    description: "Creamy burrata, ripe tomatoes, basil and extra virgin olive oil.",
    price: 16,
    vegetarian: true,
    photo: "burrata",
  },
  {
    category: "Antipasti",
    name: "Arancini ai Funghi",
    description: "Crisp mushroom risotto croquettes with a garlic aioli.",
    price: 13,
    vegetarian: true,
  },
  {
    category: "Antipasti",
    name: "Polpette al Sugo",
    description: "Beef and pork meatballs, slow-cooked tomato sauce and grilled bread.",
    price: 15,
  },
  {
    category: "Antipasti",
    name: "Focaccia al Rosmarino",
    description: "Rosemary focaccia, flaky sea salt and olive oil.",
    price: 8,
    vegetarian: true,
    plantBased: true,
  },
  {
    category: "Pasta",
    name: "Pappardelle al Ragù",
    description: "Wide ribbons of pasta with slow-cooked beef ragù and Parmigiano.",
    price: 25,
    photo: "ragu",
  },
  {
    category: "Pasta",
    name: "Tagliatelle ai Funghi",
    description: "Silky ribbons, mixed mushrooms, thyme and a little butter.",
    price: 23,
    vegetarian: true,
  },
  {
    category: "Pasta",
    name: "Spaghetti alle Vongole",
    description: "Clams, white wine, garlic, parsley and a hint of chilli.",
    price: 27,
    unavailable: true,
  },
  {
    category: "Pasta",
    name: "Rigatoni alla Norma",
    description: "Roasted aubergine, tomato, basil and salted ricotta.",
    price: 22,
    vegetarian: true,
  },
  {
    category: "Pizza",
    name: "Margherita",
    description: "Crushed tomato, milky fior di latte, and a handful of fresh basil.",
    price: 18,
    vegetarian: true,
    photo: "margherita",
  },
  {
    category: "Pizza",
    name: "Diavola",
    description: "Spicy salami, tomato sauce, mozzarella and chilli oil.",
    price: 22,
  },
  {
    category: "Pizza",
    name: "Funghi e Timo",
    description: "Roasted mushrooms, mozzarella, thyme and garlic.",
    price: 21,
    vegetarian: true,
  },
  {
    category: "Pizza",
    name: "Prosciutto e Rucola",
    description: "Prosciutto, peppery rocket and Parmigiano shavings.",
    price: 23,
  },
  {
    category: "Mains",
    name: "Pollo al Limone",
    description: "Lemon-roasted chicken with crisp potatoes and green beans.",
    price: 28,
  },
  {
    category: "Mains",
    name: "Melanzane alla Parmigiana",
    description: "Layers of aubergine, tomato, mozzarella and vegetarian hard cheese.",
    price: 24,
    vegetarian: true,
  },
  {
    category: "Mains",
    name: "Branzino al Forno",
    description: "Roasted sea bass, white beans, tomatoes and lemon.",
    price: 32,
  },
  {
    category: "Desserts",
    name: "Tiramisù",
    description: "Espresso-soaked ladyfingers, mascarpone and a dusting of cocoa.",
    price: 11,
    vegetarian: true,
  },
  {
    category: "Desserts",
    name: "Panna Cotta alla Vaniglia",
    description: "Vanilla cream with a sharp berry compote.",
    price: 10,
  },
  {
    category: "Desserts",
    name: "Affogato",
    description: "A scoop of vanilla gelato with a shot of espresso.",
    price: 9,
    vegetarian: true,
  },
  {
    category: "Beverages",
    name: "Espresso",
    description: "A short, rich coffee to end the meal.",
    price: 4,
    vegetarian: true,
    plantBased: true,
  },
  {
    category: "Beverages",
    name: "Blood Orange Spritz",
    description: "Blood orange, sparkling water and a sprig of rosemary. Alcohol-free.",
    price: 8,
    vegetarian: true,
    plantBased: true,
  },
  {
    category: "Beverages",
    name: "Limonata",
    description: "Sparkling lemon, fresh mint and a little sugar.",
    price: 7,
    vegetarian: true,
    plantBased: true,
  },
];
export const signatureDishes = dishes.filter((dish) => dish.photo);
export const priceNote = `Illustrative prices${site.currency.confirmed ? "." : " · Currency to be confirmed."}`;
export const documents = [
  {
    title: "Dine-in Menu",
    type: "01 / DINING",
    description: "A printable version of our dine-in menu, from antipasti to something sweet.",
    photo: "margherita",
    file: "",
    preview: "",
    metadata: "",
    to: paths.menu,
    link: "Browse the menu",
  },
  {
    title: "Catering Menu",
    type: "02 / CATERING",
    description:
      "A guide to sharing menus and service styles for gatherings away from the restaurant.",
    photo: "platters",
    file: "",
    preview: "",
    metadata: "",
    to: paths.catering,
    link: "Explore catering",
  },
  {
    title: "Banquet Brochure",
    type: "03 / PRIVATE DINING",
    description: "An introduction to private dining, room arrangements, and planning an event.",
    photo: "long-table",
    file: "",
    preview: "",
    metadata: "",
    to: paths.banquet,
    link: "Explore private dining",
  },
] satisfies {
  title: string;
  type: string;
  description: string;
  photo: PhotoKey;
  file: string;
  preview: string;
  metadata: string;
  to: string;
  link: string;
}[];

export const banquet = {
  capacity: "",
  amenities: "",
  eventTypes: ["Birthday or anniversary", "Family celebration", "Work gathering", "Other event"],
  faq: [
    [
      "How many guests can the room seat?",
      "Seated and standing capacities are to be confirmed. Let us know your estimated guest count in the inquiry.",
    ],
    [
      "Can we discuss a menu for the whole table?",
      "You can include menu ideas or dietary requests in your inquiry. Menu options and service details are to be confirmed with the restaurant.",
    ],
    [
      "Does an inquiry reserve the room?",
      "No. An inquiry is a starting point. The restaurant must confirm the date and event details separately.",
    ],
  ],
};
export const serviceStyles = ["Shared platters", "Buffet-style service", "Help me decide"];
export const cateringFaq = [
  ["Can the menu be tailored to our event?", "Share your preferred dishes and dietary requirements in the inquiry. The restaurant will confirm suitable options before a proposal is agreed."],
  ["Which locations and party sizes do you cater for?", "Service area, minimum guest numbers and lead times are still to be confirmed. Include your location, date and estimated guest count so the team can advise."],
  ["Does submitting a proposal request confirm my booking?", "No. A proposal request starts the conversation. The menu, service arrangements and date must be agreed separately. This preview does not send inquiries or take payments."],
];
