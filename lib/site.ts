export const site = {
  name: "GOOD SHAPE",
  fullName: "GOOD SHAPE (Health & Fitness Studio)",
  category: "Unisex Gym & Fitness Studio",
  tagline: "Your Fitness. Your Strength. Your Journey.",
  phoneDisplay: "+91 88875 97428",
  phoneHref: "tel:+918887597428",
  whatsappNumber: "918887597428",
  instagramHandle: "@goodshape.hfs",
  instagramUrl: "https://www.instagram.com/goodshape.hfs/",
  address:
    "Kheri Road, Near Vikas Bhawan and Style Bazaar, Maharaj Nagar, Lakhimpur, Uttar Pradesh – 262701, India",
  addressShort: "Maharaj Nagar, Lakhimpur Kheri",
  hours: [
    { day: "Monday", time: "6:00 AM – 10:00 PM" },
    { day: "Tuesday", time: "6:00 AM – 10:00 PM" },
    { day: "Wednesday", time: "6:00 AM – 10:00 PM" },
    { day: "Thursday", time: "6:00 AM – 10:00 PM" },
    { day: "Friday", time: "6:00 AM – 10:00 PM" },
    { day: "Saturday", time: "6:00 AM – 10:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  // Google Maps search for the studio. Replace with the official Google Business
  // Profile review URL when it is available.
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=GOOD+SHAPE+Health+%26+Fitness+Studio+Maharaj+Nagar+Lakhimpur+Kheri",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=GOOD%20SHAPE%20Health%20%26%20Fitness%20Studio%2C%20Kheri%20Road%2C%20Maharaj%20Nagar%2C%20Lakhimpur%2C%20Uttar%20Pradesh%20262701&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=GOOD+SHAPE+Health+%26+Fitness+Studio%2C+Kheri+Road%2C+Maharaj+Nagar%2C+Lakhimpur%2C+Uttar+Pradesh+262701",
} as const;

export const aboutParagraphs = [
  "GOOD SHAPE (Health & Fitness Studio) is a unisex fitness destination designed to make fitness accessible, motivating, and enjoyable.",
  "With modern and well-maintained equipment, a clean workout environment, and supportive trainers, we provide an atmosphere where beginners and experienced fitness enthusiasts can work towards their goals.",
  "Whether your focus is strength, endurance, weight management, or overall fitness, GOOD SHAPE is here to support your journey.",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Membership", href: "#membership" },
  { label: "Programs", href: "#facilities" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

/** Encode once, open in a new tab. Replace the number in one place if it changes. */
export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const generalMessage =
  "Hello GOOD SHAPE, I would like to know more about your gym, programs and membership options.";

export const generalWhatsappUrl = whatsappUrl(generalMessage);

export type Plan = {
  id: string;
  name: string;
  price: string;
  unit: string;
  note: string;
  features: string[];
  popular?: boolean;
  message: string;
};

/**
 * Membership prices are not published for this site. Each plan shows
 * "Contact for pricing" and messages are passed through encodeURIComponent()
 * by whatsappUrl().
 */
export const plans: Plan[] = [
  {
    id: "daily",
    name: "Daily Pass",
    price: "Contact",
    unit: "for Pricing",
    note: "Try the studio with a single-day visit.",
    features: [
      "Gym Floor Access",
      "Strength & Weight Training",
      "Cardio & Endurance",
    ],
    message:
      "Hello GOOD SHAPE, I am interested in your Daily Pass membership. Please share the membership price and joining details.",
  },
  {
    id: "monthly",
    name: "Monthly Plan",
    price: "Contact",
    unit: "for Pricing",
    note: "A flexible way to build a routine.",
    features: [
      "Full Gym Access",
      "Strength & Weight Training",
      "Cardio & Endurance",
      "General Fitness Training",
    ],
    popular: true,
    message:
      "Hello GOOD SHAPE, I am interested in your Monthly Plan membership. Please share the membership price and joining details.",
  },
  {
    id: "half-yearly",
    name: "Half-Yearly Plan",
    price: "Contact",
    unit: "for Pricing",
    note: "For members planning longer-term training.",
    features: [
      "Full Gym Access",
      "Strength & Weight Training",
      "Cardio & Endurance",
      "Weight Management",
    ],
    message:
      "Hello GOOD SHAPE, I am interested in your Half-Yearly Plan membership. Please share the membership price and joining details.",
  },
  {
    id: "annual",
    name: "Annual Plan",
    price: "Contact",
    unit: "for Pricing",
    note: "For long-term fitness goals.",
    features: [
      "Full Gym Access",
      "Strength & Weight Training",
      "Cardio & Endurance",
      "Personal Training Options",
    ],
    message:
      "Hello GOOD SHAPE, I am interested in your Annual Plan membership. Please share the membership price and joining details.",
  },
];

export const features = [
  {
    number: "01",
    title: "Modern Workout Equipment",
    description:
      "Modern and well-maintained equipment for structured strength, cardio and conditioning sessions.",
    icon: "dumbbell",
  },
  {
    number: "02",
    title: "Supportive Trainers",
    description:
      "Supportive and attentive trainers who help beginners and experienced members alike.",
    icon: "users",
  },
  {
    number: "03",
    title: "Unisex Environment",
    description:
      "A clean, motivating and inclusive studio for every fitness level.",
    icon: "heart",
  },
];

export type Program = {
  title: string;
  description: string;
  image: string;
  tag: string;
};

export const programs: Program[] = [
  {
    title: "Strength Training",
    description:
      "Build strength, improve muscle development, and work towards a stronger physique with dedicated strength training facilities.",
    image: "/images/program-1.jpg",
    tag: "Strength",
  },
  {
    title: "Cardio Training",
    description:
      "Improve cardiovascular endurance and overall fitness through effective cardio workouts.",
    image: "/images/program-2.jpg",
    tag: "Cardio",
  },
  {
    title: "Zumba",
    description:
      "Enjoy energetic dance-based workouts that combine movement, music, and fitness.",
    image: "/images/program-3.jpg",
    tag: "Dance fitness",
  },
  {
    title: "Yoga & Conditioning",
    description:
      "Improve flexibility, mobility, balance, and overall physical conditioning.",
    image: "/images/program-4.jpg",
    tag: "Mobility",
  },
  {
    title: "Outdoor Workouts",
    description:
      "Add variety to your fitness routine with outdoor workout activities.",
    image: "/images/program-5.jpg",
    tag: "Outdoor",
  },
  {
    title: "Personal Training",
    description:
      "Get individual attention and fitness guidance through personal training options.",
    image: "/images/program-6.jpg",
    tag: "One-to-one",
  },
  {
    title: "Online Fitness Classes",
    description:
      "Access online fitness classes with the applicable membership.",
    image: "/images/program-7.jpg",
    tag: "Online",
  },
];

export const amenities = [
  "Modern workout equipment",
  "Well-maintained gym machines",
  "Clean and organized workout environment",
  "Supportive and attentive trainers",
  "CCTV surveillance",
  "First-aid availability",
  "Personal training options",
  "Shower facilities",
  "Restrooms",
  "Wheelchair-accessible entrance and parking",
  "On-site and street parking",
  "Digital payment facilities",
];

export const whyChoose = [
  "Modern and well-maintained equipment.",
  "Clean and motivating environment.",
  "Supportive fitness trainers.",
  "Workout options for different fitness levels.",
  "Personal training availability.",
  "Safety-conscious facilities.",
  "Unisex fitness environment.",
];

export const trainers = [
  {
    role: "Strength Coach",
    focus: "Sample profile — add coach name, experience and certifications.",
    image: "/images/trainer-1.jpg",
  },
  {
    role: "Fitness Coach",
    focus: "Sample profile — add coach name, experience and certifications.",
    image: "/images/trainer-2.jpg",
  },
  {
    role: "Conditioning Coach",
    focus: "Sample profile — add coach name, experience and certifications.",
    image: "/images/trainer-3.jpg",
  },
];

export type Transformation = {
  id: string;
  title: string;
  category: string;
  extraCategory?: string;
  description: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

/**
 * Illustrative before/after pairs supplied as a single 2x2 collage sheet and
 * split into individual layers. These are NOT verified member results.
 * Replace the JPG files in public/images/transformations/ (before-1.jpg /
 * after-1.jpg, etc.) with consented real photographs before presenting them
 * as genuine results. Keep both images in a pair the same aspect ratio.
 */
export const transformations: Transformation[] = [
  {
    id: "transformation-1",
    title: "Skinny to Muscular",
    category: "Muscle Gain",
    description:
      "Focused resistance training for members working towards a stronger, more developed physique.",
    before: "/images/transformations/before-1.jpg",
    after: "/images/transformations/after-1.jpg",
    beforeAlt:
      "Illustrative before visual for the skinny to muscular transformation — not a verified member result.",
    afterAlt:
      "Illustrative after visual for the skinny to muscular transformation — not a verified member result.",
  },
  {
    id: "transformation-2",
    title: "Fat Loss Transformation",
    category: "Fat Loss",
    description:
      "Structured training and conditioning for members working towards a leaner, athletic physique.",
    before: "/images/transformations/before-2.jpg",
    after: "/images/transformations/after-2.jpg",
    beforeAlt:
      "Illustrative before visual for the fat loss transformation — not a verified member result.",
    afterAlt:
      "Illustrative after visual for the fat loss transformation — not a verified member result.",
  },
  {
    id: "transformation-3",
    title: "Fitness Transformation",
    category: "Fat Loss",
    description:
      "Supportive coaching and conditioning for members working towards a leaner, fitter physique.",
    before: "/images/transformations/before-3.jpg",
    after: "/images/transformations/after-3.jpg",
    beforeAlt:
      "Illustrative before visual for the fitness transformation — not a verified member result.",
    afterAlt:
      "Illustrative after visual for the fitness transformation — not a verified member result.",
  },
  {
    id: "transformation-4",
    title: "Strength & Muscle Gain",
    category: "Muscle Gain",
    extraCategory: "Strength Training",
    description:
      "Strength-focused training for members working towards a toned, visibly stronger physique.",
    before: "/images/transformations/before-4.jpg",
    after: "/images/transformations/after-4.jpg",
    beforeAlt:
      "Illustrative before visual for the strength and muscle gain transformation — not a verified member result.",
    afterAlt:
      "Illustrative after visual for the strength and muscle gain transformation — not a verified member result.",
  },
];

/**
 * Genuine Google reviews supplied by the business. Quotes are reproduced as
 * provided; no rating or review count is displayed because none was supplied.
 */
export const reviews = [
  {
    name: "Parth Pandey",
    initials: "PP",
    quote:
      "This gym is truly one of the best and most exceptional places to train. The environment is highly motivating, the equipment is modern and well-maintained, and the trainers are knowledgeable and supportive.",
  },
  {
    name: "Arya Mehrotra",
    initials: "AM",
    quote:
      "I've been working out at this gym for a few months now, and the experience has been absolutely amazing. The equipment is top-notch, the environment is clean, and the trainers genuinely support your fitness journey.",
  },
  {
    name: "Iqra Siddiqui",
    initials: "IS",
    quote:
      "Good Shape Gym offers a motivating atmosphere, excellent service, modern machines, and high cleanliness standards. The owner is dedicated and approachable, ensuring quality facilities.",
  },
];

export const gallery = [
  {
    image: "/images/gallery-1.jpg",
    alt: "Gym photograph from GOOD SHAPE showing the training floor and equipment.",
    caption: "Training floor",
  },
  {
    image: "/images/gallery-2.jpg",
    alt: "Gym photograph from GOOD SHAPE showing workout equipment.",
    caption: "Equipment",
  },
  {
    image: "/images/gallery-3.jpg",
    alt: "Gym photograph from GOOD SHAPE showing the workout area.",
    caption: "Workout area",
  },
  {
    image: "/images/gallery-4.jpg",
    alt: "Gym photograph from GOOD SHAPE showing strength and cardio equipment.",
    caption: "Strength zone",
  },
  {
    image: "/images/gallery-5.jpg",
    alt: "Gym photograph from GOOD SHAPE showing the studio interior.",
    caption: "Inside the studio",
  },
  {
    image: "/images/gallery-6.jpg",
    alt: "Gym photograph showing dumbbells and free weights.",
    caption: "Free weights",
  },
  {
    image: "/images/gallery-7.jpg",
    alt: "Gym photograph showing training equipment and accessories.",
    caption: "The details",
  },
  {
    image: "/images/gallery-8.jpg",
    alt: "Gym photograph showing a barbell training area.",
    caption: "Training area",
  },
];
