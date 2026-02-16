export interface Ingredient {
  id: string;
  name: string;
  density: number;
  category: string;
}

export interface Conversion {
  id: string;
  fromValue: number;
  fromUnit: string;
  toValue: number;
  toUnit: string;
  ingredientId: string;
  ingredientName: string;
  timestamp: number;
}

export interface Recipe {
  id: string;
  name: string;
  originalServings: number;
  ingredients: RecipeIngredient[];
}

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
}

export type UnitType = 'volume' | 'weight';

export interface Unit {
  id: string;
  name: string;
  symbol: string;
  type: UnitType;
  factor: number;
}