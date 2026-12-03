/**
 * Roséa Beauty — Curated Brands & 30 Beauty Products Catalog (INR ₹)
 * Brands: Mamaearth, Joy, Lakmé, Nivea, SUGAR Cosmetics, Minimalist, Maybelline, Dior Beauty
 * Categories (8): Makeup (4), Skincare (4), Haircare (4), Face Wash (4), Lip Care (4), Perfumes (4), Beauty Tools (3), Bath & Body (3)
 */

window.ROSEA_BRANDS = [
  {
    name: "Mamaearth",
    monogram: "ME",
    origin: "Gurugram",
    tagline: "Toxin-free botanical & onion rituals"
  },
  {
    name: "Lakmé",
    monogram: "LK",
    origin: "Mumbai",
    tagline: "Runway pigments & satin finishes"
  },
  {
    name: "Maybelline",
    monogram: "MB",
    origin: "New York",
    tagline: "Iconic mascaras, compacts & tints"
  },
  {
    name: "SUGAR Cosmetics",
    monogram: "SG",
    origin: "Mumbai",
    tagline: "High-impact matte lip & face icons"
  },
  {
    name: "Minimalist",
    monogram: "MN",
    origin: "Jaipur",
    tagline: "Science-backed actives & serums"
  },
  {
    name: "Nivea",
    monogram: "NV",
    origin: "Hamburg",
    tagline: "Gentle rosewater & deep skin care"
  },
  {
    name: "Joy",
    monogram: "JY",
    origin: "Kolkata",
    tagline: "Skin fruits, honey & pH-balanced care"
  },
  {
    name: "Dior Beauty",
    monogram: "DB",
    origin: "Paris",
    tagline: "Couture floral eaux de parfum"
  }
];

window.ROSEA_PRODUCTS = [
  // ================= MAKEUP (4) =================
  {
    id: 1,
    name: "9 to 5 Primer + Matte Cover Foundation",
    brand: "Lakmé",
    category: "Makeup",
    variant: "25 ml • Warm Rose Ivory",
    price: 599,
    rating: 4.8,
    reviews: 1420,
    badge: "Bestseller",
    description: "Built-in primer foundation that glides on seamlessly for a velvety, crease-free rose-matte finish all day.",
    notes: "Finish: Soft Matte • SPF 20 • Long-Wear 16H",
    art: { shape: "cleanser", body: "#FCE6EB", cap: "#C9857D", tint: "#F3C4B8" }
  },
  {
    id: 2,
    name: "Lash Sensational Sky High Mascara",
    brand: "Maybelline",
    category: "Makeup",
    variant: "7.2 ml • Very Black",
    price: 799,
    rating: 4.9,
    reviews: 2840,
    badge: "Viral Icon",
    description: "Bamboo extract and fiber-infused mascara delivering limitless lash length and root-to-tip volume without flaking.",
    notes: "Key Actives: Bamboo Extract, Flex Tower Brush",
    art: { shape: "mascara", body: "#F5BAC8", cap: "#DCA599", tint: "#B76E79" }
  },
  {
    id: 3,
    name: "Ace Of Face Foundation Stick",
    brand: "SUGAR Cosmetics",
    category: "Makeup",
    variant: "12 g • 15 Cappuccino",
    price: 1099,
    rating: 4.7,
    reviews: 960,
    badge: "Pro Stick",
    description: "Creamy waterproof foundation stick with an attached buffing brush for effortless medium-to-full coverage on the go.",
    notes: "Finish: Natural Demi-Matte • Built-In Brush",
    art: { shape: "lipstick", body: "#2D1820", cap: "#DCA599", tint: "#E2A699" }
  },
  {
    id: 4,
    name: "Absolute Spotlight Rose Eyeshadow Palette",
    brand: "Lakmé",
    category: "Makeup",
    variant: "12 g • Stilettos Rose Gold",
    price: 995,
    rating: 4.8,
    reviews: 710,
    badge: "Runway Edit",
    description: "Intensely pigmented velvet mattes and rose-gold shimmers curated for effortless day-to-evening eye looks.",
    notes: "Shades: 9 Rose, Berry & Champagne Shimmers",
    art: { shape: "palette", body: "#3C2029", cap: "#DFB2A6", tint: "#E69DB0" }
  },

  // ================= SKINCARE (4) =================
  {
    id: 5,
    name: "10% Vitamin C Face Serum",
    brand: "Minimalist",
    category: "Skincare",
    variant: "30 ml • Ethyl Ascorbic Acid",
    price: 699,
    rating: 4.9,
    reviews: 3150,
    badge: "Top Rated",
    description: "Stable, fragrance-free Vitamin C serum with Centella water that visibly brightens dullness and fades dark spots.",
    notes: "Key Actives: 10% Ethyl Ascorbic Acid, 1% Acetyl Glucosamine",
    art: { shape: "dropper", body: "#FFF5F7", cap: "#B76E79", tint: "#F6C8B8" }
  },
  {
    id: 6,
    name: "5% Niacinamide + Hyaluronic Acid Serum",
    brand: "Minimalist",
    category: "Skincare",
    variant: "30 ml • Barrier Repair",
    price: 599,
    rating: 4.8,
    reviews: 2180,
    badge: "Daily Hero",
    description: "Soothing niacinamide serum designed to balance excess sebum, calm redness, and plump dehydrated skin.",
    notes: "Key Actives: 5% Niacinamide, 1% Hyaluronic Acid, Bifida Ferment",
    art: { shape: "dropper", body: "#FFFFFF", cap: "#DCA599", tint: "#F9D6DF" }
  },
  {
    id: 7,
    name: "Skin Fruits Brightening Moisturizing Cream",
    brand: "Joy",
    category: "Skincare",
    variant: "200 ml • Active Fruit Boosters",
    price: 275,
    rating: 4.6,
    reviews: 1290,
    badge: "Value Pick",
    description: "Light fruit-infused daily cream packed with apple and jojoba extracts for soft, supple, non-greasy hydration.",
    notes: "Key Actives: Natural Fruit AHAs, Jojoba, Almond Oil",
    art: { shape: "jar", body: "#FFF3F6", cap: "#D8A79D", tint: "#F7CBD5" }
  },
  {
    id: 8,
    name: "Soft Light Moisturizing Rosewater Cream",
    brand: "Nivea",
    category: "Skincare",
    variant: "200 ml • Vitamin E & Jojoba",
    price: 349,
    rating: 4.8,
    reviews: 2450,
    badge: "Classic",
    description: "Quick-absorbing whipped moisturizer enriched with Vitamin E and rosewater essence for fresh, petal-soft skin.",
    notes: "Key Actives: Vitamin E, Jojoba Oil, Rosewater",
    art: { shape: "jar", body: "#FFFFFF", cap: "#E4B7AC", tint: "#FCE2E9" }
  },

  // ================= HAIRCARE (4) =================
  {
    id: 9,
    name: "Onion Hair Oil with Redensyl",
    brand: "Mamaearth",
    category: "Haircare",
    variant: "150 ml • Comb Applicator",
    price: 419,
    rating: 4.7,
    reviews: 4120,
    badge: "Bestseller",
    description: "Sulfur-rich onion seed oil blended with Redensyl and almond oil to nourish roots and visibly reduce hair fall.",
    notes: "Key Actives: Redensyl, Onion Seed Oil, Bhringraj",
    art: { shape: "hair-oil", body: "#FFF5F7", cap: "#B76E79", tint: "#EAB49A" }
  },
  {
    id: 10,
    name: "Rosemary Anti-Hair Fall Shampoo",
    brand: "Mamaearth",
    category: "Haircare",
    variant: "250 ml • Methi Dana & Rosemary",
    price: 349,
    rating: 4.8,
    reviews: 1860,
    badge: "Trending",
    description: "Gentle sulfate-free cleanser powered by rosemary and fenugreek extract to strengthen strands and boost scalp vitality.",
    notes: "Sulfate-Free • Paraben-Free • Dermatologically Tested",
    art: { shape: "hair-bottle", body: "#FDF4F6", cap: "#A55865", tint: "#F4C4D1" }
  },
  {
    id: 11,
    name: "Maleic Bond Repair Complex 5% Hair Serum",
    brand: "Minimalist",
    category: "Haircare",
    variant: "100 ml • Pre-Wash Treatment",
    price: 499,
    rating: 4.8,
    reviews: 1540,
    badge: "Bond Tech",
    description: "Pre-shampoo bond-repair elixir with Maleic Acid and Amino Acids to mend broken disulfide bonds and tame frizz.",
    notes: "Key Actives: 5% Maleic Acid, Transglutaminase, Argan",
    art: { shape: "hair-oil", body: "#FCEAF0", cap: "#C98C82", tint: "#F2C6B8" }
  },
  {
    id: 12,
    name: "Argan Hair Mask with Milk Protein",
    brand: "Mamaearth",
    category: "Haircare",
    variant: "200 ml • Deep Repair Jar",
    price: 599,
    rating: 4.7,
    reviews: 980,
    badge: "Deep Care",
    description: "Rich conditioning mask infused with Moroccan argan oil and milk protein to restore bounce and silky detangling.",
    notes: "Key Actives: Moroccan Argan Oil, Milk Protein, Rosemary",
    art: { shape: "jar", body: "#FFF2F5", cap: "#DCA599", tint: "#F3C3CF" }
  },

  // ================= FACE WASH (4) =================
  {
    id: 13,
    name: "Ubtan Natural Glow Face Wash",
    brand: "Mamaearth",
    category: "Face Wash",
    variant: "150 ml • Turmeric & Saffron",
    price: 259,
    rating: 4.8,
    reviews: 5210,
    badge: "No. 1 Pick",
    description: "Traditional ubtan cleanser with turmeric, saffron, and walnut beads that gently exfoliates tan and brightens tone.",
    notes: "Key Actives: Turmeric, Saffron, Licorice Extract",
    art: { shape: "cleanser", body: "#FFF6EE", cap: "#D49B8E", tint: "#F3C99F" }
  },
  {
    id: 14,
    name: "Pure & Safe pH 5.5 Hydra Face Wash",
    brand: "Joy",
    category: "Face Wash",
    variant: "150 ml • Ceramides & Rose",
    price: 199,
    rating: 4.7,
    reviews: 890,
    badge: "Gentle pH",
    description: "Soap-free gel cleanser calibrated to skin's natural pH 5.5 to sweep away impurities while keeping moisture intact.",
    notes: "Sulfate-Free • Ceramide Support • Sensitive Skin Safe",
    art: { shape: "cleanser", body: "#FCE4EB", cap: "#B76E79", tint: "#F5B8C8" }
  },
  {
    id: 15,
    name: "2% Salicylic Acid + LHA Face Wash",
    brand: "Minimalist",
    category: "Face Wash",
    variant: "100 ml • Pore Clarifying Gel",
    price: 299,
    rating: 4.9,
    reviews: 3640,
    badge: "Acne Care",
    description: "Non-drying BHA cleanser combining Salicylic Acid and LHA to unclog pores, reduce blackheads, and balance oil.",
    notes: "Key Actives: 2% Salicylic Acid, Zinc PCA, LHA",
    art: { shape: "hair-bottle", body: "#FFFFFF", cap: "#B76E79", tint: "#F8D7E0" }
  },
  {
    id: 16,
    name: "Milk Delights Rosewater Face Wash",
    brand: "Nivea",
    category: "Face Wash",
    variant: "100 ml • Sensitive Skin",
    price: 225,
    rating: 4.7,
    reviews: 1670,
    badge: "Soft Cleanse",
    description: "Creamy milk-protein and rosewater cleanser that removes daily grime gently while leaving cheeks velvety smooth.",
    notes: "Key Actives: Milk Proteins, Damask Rosewater",
    art: { shape: "cleanser", body: "#FBE5EA", cap: "#C9857D", tint: "#F2B8C7" }
  },

  // ================= LIP CARE (4) =================
  {
    id: 17,
    name: "Soft Rosé Caring Lip Balm",
    brand: "Nivea",
    category: "Lip Care",
    variant: "4.8 g • Sheer Rose Tint",
    price: 215,
    rating: 4.8,
    reviews: 3120,
    badge: "Everyday Icon",
    description: "Enriched with rose extract and natural oils to lock in 24-hour moisture with a subtle, flattering petal-pink sheen.",
    notes: "Key Actives: Shea Butter, Jojoba Oil, Rose Extract",
    art: { shape: "lipbalm", body: "#F9DCE3", cap: "#F4A3B8", tint: "#E57A93" }
  },
  {
    id: 18,
    name: "Baby Lips Pink Lolita Moisture Balm",
    brand: "Maybelline",
    category: "Lip Care",
    variant: "4 g • SPF 20 Berry Pink",
    price: 199,
    rating: 4.7,
    reviews: 2740,
    badge: "Cult Classic",
    description: "Vitamin E and shea butter lip care stick that repairs chapped lips and imparts a playful glossy pink tint.",
    notes: "Key Actives: Centella, Vitamin E, SPF 20 Shield",
    art: { shape: "lipbalm", body: "#FCE4EC", cap: "#D16B86", tint: "#EC6E91" }
  },
  {
    id: 19,
    name: "Tipsy Lips Moisturizing Lip Balm",
    brand: "SUGAR Cosmetics",
    category: "Lip Care",
    variant: "4.5 g • 01 Mojito / Rose Fizz",
    price: 249,
    rating: 4.8,
    reviews: 1490,
    badge: "Bestseller",
    description: "Ultra-cushiony Jojoba and Shea Butter lip balm that smooths fine lip lines and preps lips for matte lipsticks.",
    notes: "Key Actives: Jojoba Oil, Vitamin E, Shea Butter, SPF",
    art: { shape: "lipbalm", body: "#FFFFFF", cap: "#B76E79", tint: "#F299B0" }
  },
  {
    id: 20,
    name: "8% L-Ascorbic Acid Lip Treatment Balm",
    brand: "Minimalist",
    category: "Lip Care",
    variant: "12 g • Brightening Peptide Balm",
    price: 399,
    rating: 4.8,
    reviews: 1180,
    badge: "Pigment Care",
    description: "Targeted lip treatment with Vitamin C and Glycerin to brighten lip pigmentation and nourish dry corners overnight.",
    notes: "Key Actives: 8% L-Ascorbic Acid, 1% Vitamin E, Glycerin",
    art: { shape: "jar", body: "#FFF5F7", cap: "#C9857D", tint: "#F5B8C8" }
  },

  // ================= PERFUMES (4) =================
  {
    id: 21,
    name: "ME First Rain Eau De Parfum",
    brand: "Mamaearth",
    category: "Perfumes",
    variant: "50 ml • Fresh Floral Citrus",
    price: 699,
    rating: 4.7,
    reviews: 840,
    badge: "Long Lasting",
    description: "Crisp bergamot and white rose petals blended over warm cedarwood for an uplifting signature scent up to 12 hours.",
    notes: "Notes: Bergamot, White Rose, Musk, Cedarwood",
    art: { shape: "perfume-square", body: "#FFF5F7", cap: "#B76E79", tint: "#F4CED7" }
  },
  {
    id: 22,
    name: "La La Love Long-Wear Floral Mist",
    brand: "SUGAR Cosmetics",
    category: "Perfumes",
    variant: "50 ml • Velvet Peony & Vanilla",
    price: 599,
    rating: 4.7,
    reviews: 615,
    badge: "Date Night",
    description: "Playful pink peony, raspberry blossom, and warm vanilla amber designed for effortless day-to-night fragrance.",
    notes: "Notes: Pink Peony, Raspberry, Warm Vanilla",
    art: { shape: "perfume-round", body: "#FCE1E9", cap: "#DCA599", tint: "#EC8EA7" }
  },
  {
    id: 23,
    name: "Miss Dior Blooming Bouquet EDT",
    brand: "Dior Beauty",
    category: "Perfumes",
    variant: "50 ml • Sparkling Couture Floral",
    price: 8900,
    rating: 4.9,
    reviews: 1640,
    badge: "Luxury Icon",
    description: "A tender, luminous bouquet of freshly bloomed Damascus rose, pink peony, and soft white musk tied in couture silk.",
    notes: "Notes: Calabrian Bergamot, Damascus Rose, White Musk",
    art: { shape: "perfume-square", body: "#FCE8EE", cap: "#DCA599", tint: "#F5B8C8" }
  },
  {
    id: 24,
    name: "Pearl & Rose Floral Body Mist",
    brand: "Nivea",
    category: "Perfumes",
    variant: "150 ml • Alcohol-Light Mist",
    price: 399,
    rating: 4.6,
    reviews: 920,
    badge: "Fresh Mist",
    description: "Delicate pearl-infused floral mist delivering 48-hour freshness with soft white rose and powdery musk notes.",
    notes: "Notes: White Rose, Pearl Essence, Soft Musk",
    art: { shape: "perfume-round", body: "#FFFFFF", cap: "#B76E79", tint: "#F9D6DF" }
  },

  // ================= BEAUTY TOOLS (3) =================
  {
    id: 25,
    name: "Blend Trend Rose-Gold Foundation Brush",
    brand: "SUGAR Cosmetics",
    category: "Beauty Tools",
    variant: "Dense Kabuki Vegan Bristles",
    price: 499,
    rating: 4.8,
    reviews: 740,
    badge: "Pro Tool",
    description: "Ultra-plush synthetic kabuki brush with a weighted rose-gold ferrule that buffs liquid and cream formulas streak-free.",
    notes: "100% Cruelty-Free Taklon Bristles • Rose-Gold Handle",
    art: { shape: "brush", body: "#F9DCE3", cap: "#B76E79", tint: "#DF8CA3" }
  },
  {
    id: 26,
    name: "Velvet Rose Makeup Blending Sponge",
    brand: "Lakmé",
    category: "Beauty Tools",
    variant: "Latex-Free Teardrop Puff",
    price: 349,
    rating: 4.7,
    reviews: 630,
    badge: "Airbrush",
    description: "Cloud-soft micro-pore sponge that expands when dampened to bounce foundation and concealer into a seamless second skin.",
    notes: "Precision Tip • Washable & Reusable • Latex-Free",
    art: { shape: "sponge", body: "#F7B7C8", cap: "#B76E79", tint: "#FBE5EA" }
  },
  {
    id: 27,
    name: "Rose-Gold Precision Eyelash Curler",
    brand: "Maybelline",
    category: "Beauty Tools",
    variant: "Includes 2 Silicone Cushions",
    price: 449,
    rating: 4.8,
    reviews: 510,
    badge: "Pinch-Free",
    description: "Ergonomically curved rose-gold lash curler crafted to fit every eye shape and lift lashes gently before mascara.",
    notes: "Hypoallergenic Silicone Pad • Wide-Angle Curve",
    art: { shape: "brush", body: "#FFFFFF", cap: "#DCA599", tint: "#E5BFB6" }
  },

  // ================= BATH & BODY (3) =================
  {
    id: 28,
    name: "Body Milk Shea Smooth & Rose Lotion",
    brand: "Nivea",
    category: "Bath & Body",
    variant: "400 ml • Deep Moisture Serum",
    price: 425,
    rating: 4.8,
    reviews: 3290,
    badge: "48H Moisture",
    description: "Velvety body milk enriched with Shea Butter and Deep Moisture Serum for visibly smoother, glowing dry skin.",
    notes: "Key Actives: Shea Butter, Deep Moisture Serum",
    art: { shape: "hair-bottle", body: "#FCEAF0", cap: "#B76E79", tint: "#F5C8D3" }
  },
  {
    id: 29,
    name: "Honey & Almonds Nourishing Body Lotion",
    brand: "Joy",
    category: "Bath & Body",
    variant: "400 ml • Vitamin E Rich",
    price: 295,
    rating: 4.7,
    reviews: 2140,
    badge: "Winter Care",
    description: "Comforting honey and sweet almond oil lotion that absorbs rapidly to repair rough patches and lock in softness.",
    notes: "Key Actives: Natural Honey, Sweet Almond Oil, Vitamin E",
    art: { shape: "cleanser", body: "#FFF5F7", cap: "#D49B8E", tint: "#F2C9A5" }
  },
  {
    id: 30,
    name: "Rose Body Wash with Vitamin C",
    brand: "Mamaearth",
    category: "Bath & Body",
    variant: "300 ml • Sulfate-Free Gel",
    price: 349,
    rating: 4.8,
    reviews: 1090,
    badge: "Bath Ritual",
    description: "Aromatic rosewater and Vitamin C shower gel that whips into rich floral foam, leaving skin cleansed and radiant.",
    notes: "Key Actives: Rose Extract, Vitamin C, Glycerin",
    art: { shape: "cleanser", body: "#FBE4EB", cap: "#A65764", tint: "#EE98AF" }
  }
];

/**
 * Generates bespoke, crisp rose-gold/pink luxury product SVG artwork
 * so all 30 items render reliably offline & online with tailored silhouettes.
 */
window.getProductSvg = function (product) {
  const { shape, body, cap, tint } = product.art;
  const uid = `g${product.id}`;

  const defs = `
    <defs>
      <linearGradient id="${uid}-rg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E7C2B8"/>
        <stop offset="50%" stop-color="${cap}"/>
        <stop offset="100%" stop-color="#9B525E"/>
      </linearGradient>
      <linearGradient id="${uid}-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="${body}" stop-opacity="0.95"/>
      </linearGradient>
    </defs>
  `;

  if (shape === "lipstick") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="30" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="44" y="70" width="32" height="54" rx="5" fill="url(#${uid}-rg)" stroke="#9B525E" stroke-width="1"/>
      <rect x="47" y="54" width="26" height="18" rx="2" fill="#F7E2DC" stroke="#C98C82" stroke-width="1"/>
      <path d="M49 54 L49 28 C49 21 63 14 71 22 L71 54 Z" fill="${tint}"/>
      <path d="M52 30 C56 26 64 25 68 28" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.55" fill="none"/>
      <rect x="44" y="88" width="32" height="6" fill="#FFFFFF" opacity="0.25"/>
    </svg>`;
  }

  if (shape === "lipbalm") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="28" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="45" y="52" width="30" height="72" rx="7" fill="${body}" stroke="#DFB4BF" stroke-width="1.3"/>
      <rect x="45" y="76" width="30" height="24" fill="url(#${uid}-rg)" opacity="0.88"/>
      <path d="M49 52 L49 26 C49 18 71 18 71 26 L71 52 Z" fill="${tint}"/>
      <path d="M54 27 C57 24 63 24 66 27" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.6" fill="none"/>
    </svg>`;
  }

  if (shape === "brush") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="26" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <path d="M38 46 C36 22 48 14 60 14 C72 14 84 22 82 46 Z" fill="${tint}"/>
      <path d="M46 28 C52 21 68 21 74 28" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.5" fill="none"/>
      <rect x="45" y="46" width="30" height="24" rx="4" fill="url(#${uid}-rg)"/>
      <path d="M49 70 L71 70 L67 122 C67 125 53 125 53 122 Z" fill="${body}" stroke="#C98C82" stroke-width="1.2"/>
    </svg>`;
  }

  if (shape === "sponge") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="126" rx="34" ry="7" fill="#E9C8D1" opacity="0.55"/>
      <path d="M60 20 C76 42 94 74 90 98 C87 115 74 122 60 122 C46 122 33 115 30 98 C26 74 44 42 60 20 Z" fill="${body}" stroke="${cap}" stroke-width="1.5"/>
      <path d="M48 48 C54 36 62 32 68 38" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.6" fill="none"/>
      <circle cx="60" cy="88" r="14" fill="${tint}" opacity="0.55"/>
    </svg>`;
  }

  if (shape === "dropper") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="28" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <path d="M53 16 C53 11 67 11 67 16 L67 34 L53 34 Z" fill="#FBE8EE" stroke="#C98C82" stroke-width="1"/>
      <rect x="47" y="34" width="26" height="12" rx="3" fill="url(#${uid}-rg)"/>
      <rect x="38" y="46" width="44" height="78" rx="12" fill="url(#${uid}-glass)" stroke="#DFB4BF" stroke-width="1.4"/>
      <rect x="42" y="64" width="36" height="54" rx="8" fill="${tint}" opacity="0.72"/>
      <rect x="45" y="72" width="30" height="26" rx="4" fill="#FFFFFF" opacity="0.88"/>
      <line x1="51" y1="82" x2="69" y2="82" stroke="${cap}" stroke-width="2" stroke-linecap="round"/>
      <line x1="54" y1="89" x2="66" y2="89" stroke="#C9A2AD" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`;
  }

  if (shape === "palette") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="38" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="20" y="28" width="80" height="92" rx="10" fill="${body}" stroke="url(#${uid}-rg)" stroke-width="2.5"/>
      <rect x="26" y="34" width="68" height="36" rx="5" fill="#FFF7F9" opacity="0.92"/>
      <rect x="26" y="75" width="68" height="39" rx="5" fill="#FBE3EA"/>
      <rect x="31" y="80" width="26" height="13" rx="3" fill="${tint}"/>
      <rect x="63" y="80" width="26" height="13" rx="3" fill="#DCA599"/>
      <rect x="31" y="97" width="26" height="13" rx="3" fill="#B76E79"/>
      <rect x="63" y="97" width="26" height="13" rx="3" fill="#F4CED7"/>
    </svg>`;
  }

  if (shape === "mascara") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="22" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="49" y="18" width="22" height="38" rx="4" fill="url(#${uid}-rg)"/>
      <rect x="47" y="54" width="26" height="70" rx="6" fill="${body}" stroke="#B76E79" stroke-width="1.2"/>
      <rect x="52" y="72" width="16" height="28" rx="2" fill="url(#${uid}-rg)" opacity="0.9"/>
      <line x1="56" y1="86" x2="64" y2="86" stroke="#FFFFFF" stroke-width="1.8"/>
    </svg>`;
  }

  if (shape === "jar") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="124" rx="36" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="28" y="44" width="64" height="16" rx="5" fill="url(#${uid}-rg)" stroke="#9B525E" stroke-width="1"/>
      <path d="M26 60 L94 60 L90 112 C89 118 84 121 78 121 L42 121 C36 121 31 118 30 112 Z" fill="url(#${uid}-glass)" stroke="#DFB4BF" stroke-width="1.4"/>
      <rect x="35" y="70" width="50" height="38" rx="6" fill="${tint}" opacity="0.55"/>
      <rect x="38" y="76" width="44" height="24" rx="4" fill="#FFFFFF" opacity="0.9"/>
      <line x1="46" y1="86" x2="74" y2="86" stroke="${cap}" stroke-width="2" stroke-linecap="round"/>
      <line x1="51" y1="93" x2="69" y2="93" stroke="#C9A2AD" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`;
  }

  if (shape === "cleanser" || shape === "hair-bottle") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="28" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="52" y="16" width="16" height="12" rx="3" fill="url(#${uid}-rg)"/>
      <rect x="46" y="28" width="28" height="14" rx="4" fill="url(#${uid}-rg)"/>
      <rect x="35" y="42" width="50" height="82" rx="14" fill="url(#${uid}-glass)" stroke="#DFB4BF" stroke-width="1.4"/>
      <rect x="40" y="58" width="40" height="58" rx="9" fill="${tint}" opacity="0.6"/>
      <rect x="43" y="66" width="34" height="38" rx="5" fill="#FFFFFF" opacity="0.92"/>
      <line x1="49" y1="80" x2="71" y2="80" stroke="${cap}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="52" y1="88" x2="68" y2="88" stroke="#C9A2AD" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`;
  }

  if (shape === "hair-oil") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="30" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <rect x="54" y="15" width="12" height="18" rx="6" fill="#FBE8EE" stroke="#C98C82" stroke-width="1"/>
      <rect x="46" y="32" width="28" height="12" rx="3" fill="url(#${uid}-rg)"/>
      <path d="M35 58 C35 46 46 44 60 44 C74 44 85 46 85 58 L83 114 C83 121 77 124 70 124 L50 124 C43 124 37 121 37 114 Z" fill="url(#${uid}-glass)" stroke="#DFB4BF" stroke-width="1.4"/>
      <path d="M40 66 L80 66 L79 112 C79 117 75 119 70 119 L50 119 C45 119 41 117 41 112 Z" fill="${tint}" opacity="0.78"/>
      <rect x="46" y="76" width="28" height="24" rx="4" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="60" cy="88" r="5" fill="url(#${uid}-rg)"/>
    </svg>`;
  }

  if (shape === "perfume-round") {
    return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
      <ellipse cx="60" cy="128" rx="32" ry="6" fill="#E9C8D1" opacity="0.55"/>
      <circle cx="60" cy="26" r="12" fill="url(#${uid}-rg)"/>
      <rect x="50" y="36" width="20" height="12" rx="2" fill="${cap}"/>
      <circle cx="60" cy="84" r="38" fill="url(#${uid}-glass)" stroke="#DFB4BF" stroke-width="1.5"/>
      <circle cx="60" cy="85" r="30" fill="${tint}" opacity="0.72"/>
      <rect x="43" y="74" width="34" height="22" rx="4" fill="#FFFFFF" opacity="0.92"/>
      <line x1="49" y1="83" x2="71" y2="83" stroke="${cap}" stroke-width="2" stroke-linecap="round"/>
      <line x1="52" y1="89" x2="68" y2="89" stroke="#C9A2AD" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}
    <ellipse cx="60" cy="128" rx="34" ry="6" fill="#E9C8D1" opacity="0.55"/>
    <rect x="46" y="18" width="28" height="20" rx="5" fill="url(#${uid}-rg)"/>
    <rect x="52" y="38" width="16" height="8" fill="#E7C2B8"/>
    <rect x="28" y="46" width="64" height="76" rx="10" fill="url(#${uid}-glass)" stroke="#DFB4BF" stroke-width="1.5"/>
    <rect x="34" y="54" width="52" height="62" rx="7" fill="${tint}" opacity="0.68"/>
    <rect x="40" y="66" width="40" height="36" rx="4" fill="#FFFFFF" opacity="0.92"/>
    <line x1="47" y1="80" x2="73" y2="80" stroke="${cap}" stroke-width="2" stroke-linecap="round"/>
    <line x1="51" y1="88" x2="69" y2="88" stroke="#C9A2AD" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`;
};

// Universal relative path resolver so root index.html and html/*.html subpages work identically
(function () {
  const scriptEl = document.currentScript;
  const srcAttr = scriptEl ? scriptEl.getAttribute("src") || "" : "";
  const pathname = (typeof window !== "undefined" && window.location && window.location.pathname) || "";
  const inSubdir = srcAttr.startsWith("../") || /\/html(\/|$)/i.test(pathname);
  window.ROSEA_ROOT_PREFIX = inSubdir ? "../" : "";
  window.roseaPath = function (rootRelPath) {
    if (!rootRelPath) return "";
    if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(rootRelPath)) {
      return rootRelPath;
    }
    const clean = String(rootRelPath)
      .replace(/^(\.\.\/)+/, "")
      .replace(/^\.\//, "")
      .replace(/^\/+/, "");
    return window.ROSEA_ROOT_PREFIX + clean;
  };
})();

// Attach real downloaded product photo paths (root-relative) to default catalog
window.ROSEA_PRODUCTS.forEach((p) => {
  if (!p.image) {
    p.image = `images/products/p${p.id}.jpg`;
  }
});

window.ADMIN_PRODUCTS_KEY = "rosea_admin_products_v1";

window.getCatalogProducts = function () {
  try {
    const raw = localStorage.getItem(window.ADMIN_PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {}
  return window.ROSEA_PRODUCTS;
};

window.getProductImageSrc = function (product) {
  const raw = product.image || `images/products/p${product.id}.jpg`;
  return window.roseaPath(raw);
};

window.getProductMediaHtml = function (product, className = "product-photo") {
  const src = window.getProductImageSrc(product);
  return `<img src="${src}" alt="${product.name}" class="${className}" loading="lazy">`;
};
