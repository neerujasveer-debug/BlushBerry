import { HairProblem } from '../types';

export const HAIR_TYPES = ["Straight", "Wavy", "Curly", "Coily", "Damaged"];

export const HAIR_PROBLEMS: HairProblem[] = [
  {
    id: "hair-fall",
    title: "Hair Fall",
    causes: ["Nutritional deficiencies (Iron, Protein)", "Stress", "Hormonal imbalance (PCOS, Thyroid)", "Hard water", "Tight hairstyles"],
    solutions: ["Scalp massage with rosemary oil", "Sulfate-free shampoo", "Silk pillowcases", "Avoiding heat styling"],
    diyMasks: ["Onion juice scalp treatment (leave for 20 mins)", "Egg yolk and Olive oil mask"],
    oilRecommendations: ["Rosemary Oil", "Coconut Oil", "Castor Oil (mixed with carrier)"],
    dietSupport: ["Eggs (Biotin)", "Spinach (Iron)", "Walnuts (Omega-3)", "Lentils (Protein)"]
  },
  {
    id: "dandruff",
    title: "Dandruff",
    causes: ["Malassezia fungus", "Dry scalp", "Sensitivity to hair products", "Infrequent washing"],
    solutions: ["Antifungal shampoos (Ketoconazole/Zinc Pyrithione)", "Apple cider vinegar rinse", "Tea tree oil"],
    diyMasks: ["Neem paste scalp mask", "Aloe vera and Lemon juice"],
    oilRecommendations: ["Tea tree oil in Jojoba", "Neem oil"],
    dietSupport: ["Probiotic foods (Yogurt)", "Zinc-rich foods (Pumpkin seeds)", "Reduced sugar intake"]
  }
];
