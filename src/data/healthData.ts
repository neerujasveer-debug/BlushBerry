import { DietPlan } from '../types';

export const DIET_PLANS: DietPlan[] = [
  {
    category: "Skin Glow",
    foods: ["Avocados", "Walnuts", "Sunflower seeds", "Sweet potatoes", "Red/Yellow peppers", "Broccoli", "Tomatoes", "Dark chocolate", "Green tea"],
    benefits: "Rich in antioxidants, Vitamin C, Vitamin E, and Beta-carotene which protect against UV damage and boost collagen.",
    samplePlan: [
      "Breakfast: Green tea + Oats with berries and seeds",
      "Lunch: Grilled salmon/Tofu with broccoli and quinoa",
      "Snack: Handful of walnuts and an Apple",
      "Dinner: Roasted sweet potato salad with various peppers"
    ]
  },
  {
    category: "Hair Growth",
    foods: ["Eggs", "Berries", "Spinach", "Fatty fish", "Sweet potatoes", "Avocados", "Nuts", "Seeds", "Oysters"],
    benefits: "Provides Biotin, Zinc, Vitamin A, and Protein - the building blocks of hair keratin.",
    samplePlan: [
      "Breakfast: Scrambled eggs with spinach",
      "Lunch: Tuna/Chickpea salad with avocado",
      "Snack: Pumpkin seeds and Yogurt",
      "Dinner: Lentil soup with whole grain bread"
    ]
  }
];

export const WELLNESS_GUIDE = {
  weightLoss: {
    tips: ["Calorie deficit", "High protein intake", "Strength training + Cardio", "Fiber-rich meals"],
    habits: ["Sleeping 8 hours", "Mindful eating", "Intermittent fasting (if suitable)"]
  },
  weightGain: {
    tips: ["Calorie surplus", "Complex carbs", "Healthy fats (Nut butters, Avocado)", "Progressive overload at the gym"],
    habits: ["Eating frequently", "Drinking calories (Smoothies)", "Reducing cardio volume"]
  }
};
