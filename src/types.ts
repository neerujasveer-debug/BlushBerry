export interface Concern {
  id: string;
  title: string;
  image?: string;
  causes: string[];
  symptoms: string[];
  dailyRoutine: string[];
  weeklyTreatments: string[];
  dos: string[];
  donts: string[];
  ingredients: string[];
  diyRemedies: string[];
  doctorAdvice: string;
}

export interface Routine {
  morning: string[];
  night: string[];
  weekly: string[];
}

export interface SkinTypeData {
  type: string;
  description: string;
  routine: Routine;
  seasonal: {
    summer: string[];
    winter: string[];
    monsoon: string[];
  };
}

export interface HairProblem {
  id: string;
  title: string;
  causes: string[];
  solutions: string[];
  diyMasks: string[];
  oilRecommendations: string[];
  dietSupport: string[];
}

export interface DIYRemedy {
  id: string;
  topic: string;
  title: string;
  category: 'skin' | 'hair' | 'body' | 'eyes';
  ingredients: string[];
  steps: string[];
  frequency: string;
  precautions: string;
  isCustom?: boolean;
  imageUrl?: string;
}

export interface DietPlan {
  category: string;
  foods: string[];
  benefits: string;
  samplePlan: string[];
}
