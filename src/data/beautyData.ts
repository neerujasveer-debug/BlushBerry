import { SkinTypeData, Concern, DIYRemedy } from '../types';

export const SKIN_TYPES: SkinTypeData[] = [
  {
    type: "Oily",
    description: "Characterized by excess sebum production, enlarged pores, and a shiny appearance.",
    routine: {
      morning: ["Gentle Cleanser", "Salicylic Acid Toner", "Oil-free Moisturizer", "Gel-based SPF 50"],
      night: ["Double Cleanse (Micellar + Foam)", "Niacinamide Serum", "Lightweight Night Cream"],
      weekly: ["Clay Mask", "Chemical Exfoliation (BHA)"]
    },
    seasonal: {
      summer: ["Blotting papers", "Lightweight gels", "Double cleansing"],
      winter: ["Switch to non-stripping cleanser", "Hyaluronic acid"],
      monsoon: ["Antibacterial toner", "Anti-fungal powders"]
    }
  },
  {
    type: "Dry",
    description: "Lacks moisture and natural oils, often feeling tight, flaky, or rough.",
    routine: {
      morning: ["Creamy Cleanser", "Hydrating Toner", "Vitamin C", "Rich Moisturizer", "Ceramide SPF"],
      night: ["Oil Cleanser", "Hyaluronic Acid on damp skin", "Facial Oil", "Sleeping Mask"],
      weekly: ["Gentle Milk Peel", "Overnight Hydrating Mask"]
    },
    seasonal: {
      summer: ["Lightweight lotions", "Frequent misting"],
      winter: ["Thick balms", "Humidifier use", "Skip morning cleanse"],
      monsoon: ["Barrier repair cream", "Avoid hot showers"]
    }
  }
];

export const SKIN_CONCERNS: Concern[] = [
  {
    id: "acne",
    title: "Acne & Pimples",
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=400",
    causes: ["Excess oil production", "Clogged hair follicles", "Bacteria (C. acnes)", "Hormonal changes", "Diet & Stress"],
    symptoms: ["Whiteheads", "Blackheads", "Small red bumps (papules)", "Pus-filled bumps (pustules)", "Cystic lumps"],
    dailyRoutine: ["Salicylic acid wash", "Zinc-based spot treatment", "Non-comedogenic moisturizer", "Mineral SPF"],
    weeklyTreatments: ["Azelaic acid application", "LED blue light therapy", "Clay detoxification"],
    dos: ["Change pillowcases often", "Clean phone screen", "Keep hair off face"],
    donts: ["Pop or squeeze pimples", "Use heavy oils", "Over-scrub your skin"],
    ingredients: ["Salicylic Acid (BHA)", "Benzoyl Peroxide", "Adapalene", "Tea Tree Oil", "Niacinamide"],
    diyRemedies: ["Honey & Cinnamon spot treatment", "Aloe Vera gel cooling", "Green tea toner"],
    doctorAdvice: "See a dermatologist if acne is cystic, causing scarring, or not responding to OTC treatments after 3 months."
  },
  {
    id: "dark-circles",
    title: "Dark Circles",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=400",
    causes: ["Sleep deprivation", "Genetics", "Aging (thinning skin)", "Eye strain", "Dehydration", "Allergies"],
    symptoms: ["Dark shadows under eyes", "Puffiness", "Hollow appearance"],
    dailyRoutine: ["Caffeine-infused eye cream", "Cold compress", "Gentle massage", "SPF around eye area"],
    weeklyTreatments: ["Cold tea bag eye masks", "Eye patches with Retinol", "Lymphatic drainage massage"],
    dos: ["Sleep 7-9 hours", "Elevate head while sleeping", "Wear sunglasses"],
    donts: ["Rub your eyes", "Excessive salt intake", "Alcohol consumption before bed"],
    ingredients: ["Caffeine", "Vitamin K", "Retinol", "Hyaluronic Acid", "Vitamin C"],
    diyRemedies: ["Chilled cucumber slices", "Cold potato juice", "Sweet almond oil massage"],
    doctorAdvice: "Consult a doctor if dark circles are accompanied by swelling in only one eye or appear suddenly."
  }
];

export const PRE_ADDED_REMEDIES: DIYRemedy[] = [
  {
    id: "remedy-1",
    topic: "Luminosity & Clarity",
    title: "Glowing Turmeric Compendium",
    category: "skin",
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    ingredients: ["1 tsp Turmeric powder", "1 tbsp Honey", "1 tsp Yogurt"],
    steps: ["Mix active botanical ingredients into a smooth paste", "Apply to clinical-clean facial surface", "Incubate for 15 minutes for cellular absorption", "Neutralize with lukewarm water rinse"],
    frequency: "7 Day Interval",
    precautions: "Conduct patch test. Curmeric may cause temporary epidermal staining."
  },
  {
    id: "remedy-2",
    topic: "Scalp Microbiome",
    title: "Anti-Microbial Follicle Mask",
    category: "hair",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800",
    ingredients: ["2 tbsp Curd (Yogurt)", "1 tsp Lemon juice", "Few drops of Tea Tree oil"],
    steps: ["Homogenize elements and apply to dermal scalp", "Manual massage for 5 mins to stimulate circulation", "30 minute duration for follicular integration", "Cleanse with clinical-grade mild shampoo"],
    frequency: "Bi-Weekly Protocol",
    precautions: "Contraindexed for open lesions or extreme dermal sensitivity."
  }
];
