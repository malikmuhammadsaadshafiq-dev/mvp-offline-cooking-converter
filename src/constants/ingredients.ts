import { Ingredient, Unit, Recipe } from '../types';

export const UNITS: Unit[] = [
  { id: 'ml', name: 'Milliliter', symbol: 'ml', type: 'volume', factor: 1 },
  { id: 'l', name: 'Liter', symbol: 'L', type: 'volume', factor: 1000 },
  { id: 'tsp', name: 'Teaspoon', symbol: 'tsp', type: 'volume', factor: 4.92892 },
  { id: 'tbsp', name: 'Tablespoon', symbol: 'tbsp', type: 'volume', factor: 14.7868 },
  { id: 'cup', name: 'Cup (US)', symbol: 'cup', type: 'volume', factor: 236.588 },
  { id: 'floz', name: 'Fluid Ounce', symbol: 'fl oz', type: 'volume', factor: 29.5735 },
  { id: 'pint', name: 'Pint', symbol: 'pt', type: 'volume', factor: 473.176 },
  { id: 'quart', name: 'Quart', symbol: 'qt', type: 'volume', factor: 946.353 },
  { id: 'gal', name: 'Gallon', symbol: 'gal', type: 'volume', factor: 3785.41 },
  { id: 'g', name: 'Gram', symbol: 'g', type: 'weight', factor: 1 },
  { id: 'kg', name: 'Kilogram', symbol: 'kg', type: 'weight', factor: 1000 },
  { id: 'oz', name: 'Ounce', symbol: 'oz', type: 'weight', factor: 28.3495 },
  { id: 'lb', name: 'Pound', symbol: 'lb', type: 'weight', factor: 453.592 },
];

export const INGREDIENTS: Ingredient[] = [
  { id: '1', name: 'Water', density: 1.0, category: 'Liquids' },
  { id: '2', name: 'All-Purpose Flour', density: 0.53, category: 'Flours' },
  { id: '3', name: 'Bread Flour', density: 0.54, category: 'Flours' },
  { id: '4', name: 'Cake Flour', density: 0.48, category: 'Flours' },
  { id: '5', name: 'Whole Wheat Flour', density: 0.51, category: 'Flours' },
  { id: '6', name: 'Granulated Sugar', density: 0.85, category: 'Sugars' },
  { id: '7', name: 'Brown Sugar (Packed)', density: 0.93, category: 'Sugars' },
  { id: '8', name: 'Powdered Sugar', density: 0.56, category: 'Sugars' },
  { id: '9', name: 'Butter', density: 0.911, category: 'Dairy' },
  { id: '10', name: 'Milk', density: 1.03, category: 'Dairy' },
  { id: '11', name: 'Heavy Cream', density: 0.994, category: 'Dairy' },
  { id: '12', name: 'Yogurt', density: 1.03, category: 'Dairy' },
  { id: '13', name: 'Honey', density: 1.42, category: 'Sweeteners' },
  { id: '14', name: 'Maple Syrup', density: 1.37, category: 'Sweeteners' },
  { id: '15', name: 'Corn Syrup', density: 1.4, category: 'Sweeteners' },
  { id: '16', name: 'Vegetable Oil', density: 0.92, category: 'Oils' },
  { id: '17', name: 'Olive Oil', density: 0.918, category: 'Oils' },
  { id: '18', name: 'Coconut Oil', density: 0.924, category: 'Oils' },
  { id: '19', name: 'Cocoa Powder', density: 0.43, category: 'Baking' },
  { id: '20', name: 'Baking Powder', density: 0.9, category: 'Baking' },
  { id: '21', name: 'Baking Soda', density: 2.2, category: 'Baking' },
  { id: '22', name: 'Salt (Table)', density: 1.217, category: 'Seasonings' },
  { id: '23', name: 'Kosher Salt', density: 0.8, category: 'Seasonings' },
  { id: '24', name: 'Rice (Uncooked)', density: 0.85, category: 'Grains' },
  { id: '25', name: 'Oats (Rolled)', density: 0.38, category: 'Grains' },
  { id: '26', name: 'Quinoa (Uncooked)', density: 0.75, category: 'Grains' },
  { id: '27', name: 'Almonds (Whole)', density: 0.46, category: 'Nuts' },
  { id: '28', name: 'Walnuts (Chopped)', density: 0.43, category: 'Nuts' },
  { id: '29', name: 'Peanut Butter', density: 1.1, category: 'Spreads' },
  { id: '30', name: 'Nutella', density: 1.2, category: 'Spreads' },
  { id: '31', name: 'Mayonnaise', density: 0.91, category: 'Condiments' },
  { id: '32', name: 'Ketchup', density: 1.35, category: 'Condiments' },
  { id: '33', name: 'Mustard', density: 1.05, category: 'Condiments' },
  { id: '34', name: 'Soy Sauce', density: 1.2, category: 'Condiments' },
  { id: '35', name: 'Vinegar', density: 1.01, category: 'Condiments' },
  { id: '36', name: 'Lemon Juice', density: 1.03, category: 'Juices' },
  { id: '37', name: 'Orange Juice', density: 1.04, category: 'Juices' },
  { id: '38', name: 'Coconut Milk', density: 1.01, category: 'Dairy' },
  { id: '39', name: 'Molasses', density: 1.4, category: 'Sweeteners' },
  { id: '40', name: 'Cornstarch', density: 0.54, category: 'Thickeners' },
  { id: '41', name: 'Ground Beef (Raw)', density: 0.95, category: 'Meat' },
  { id: '42', name: 'Chicken Breast (Raw)', density: 1.04, category: 'Meat' },
  { id: '43', name: 'Egg (Whole)', density: 1.03, category: 'Dairy' },
  { id: '44', name: 'Egg White', density: 1.04, category: 'Dairy' },
  { id: '45', name: 'Egg Yolk', density: 1.03, category: 'Dairy' },
  { id: '46', name: 'Shredded Cheese', density: 0.4, category: 'Dairy' },
  { id: '47', name: 'Cream Cheese', density: 1.05, category: 'Dairy' },
  { id: '48', name: 'Sour Cream', density: 1.0, category: 'Dairy' },
  { id: '49', name: 'Mascarpone', density: 1.05, category: 'Dairy' },
  { id: '50', name: 'Ricotta', density: 1.05, category: 'Dairy' },
];

export const DEMO_RECIPES: Recipe[] = [
  {
    id: 'demo-1',
    name: 'Classic Chocolate Cake',
    originalServings: 8,
    ingredients: [
      { name: 'All-Purpose Flour', amount: 1.5, unit: 'cup' },
      { name: 'Granulated Sugar', amount: 1, unit: 'cup' },
      { name: 'Cocoa Powder', amount: 0.5, unit: 'cup' },
      { name: 'Butter', amount: 0.5, unit: 'cup' },
      { name: 'Milk', amount: 1, unit: 'cup' },
      { name: 'Egg', amount: 2, unit: 'large' },
    ]
  },
  {
    id: 'demo-2',
    name: 'Sourdough Bread',
    originalServings: 1,
    ingredients: [
      { name: 'Bread Flour', amount: 500, unit: 'g' },
      { name: 'Water', amount: 350, unit: 'ml' },
      { name: 'Salt', amount: 10, unit: 'g' },
    ]
  },
  {
    id: 'demo-3',
    name: 'Pancakes',
    originalServings: 4,
    ingredients: [
      { name: 'All-Purpose Flour', amount: 1.5, unit: 'cup' },
      { name: 'Milk', amount: 1.25, unit: 'cup' },
      { name: 'Egg', amount: 1, unit: 'large' },
      { name: 'Butter', amount: 3, unit: 'tbsp' },
      { name: 'Baking Powder', amount: 3.5, unit: 'tsp' },
    ]
  },
  {
    id: 'demo-4',
    name: 'Carbonara',
    originalServings: 2,
    ingredients: [
      { name: 'Spaghetti', amount: 200, unit: 'g' },
      { name: 'Egg Yolk', amount: 4, unit: 'large' },
      { name: 'Pecorino Cheese', amount: 50, unit: 'g' },
      { name: 'Guanciale', amount: 100, unit: 'g' },
    ]
  },
  {
    id: 'demo-5',
    name: 'Apple Pie',
    originalServings: 8,
    ingredients: [
      { name: 'All-Purpose Flour', amount: 2.5, unit: 'cup' },
      { name: 'Butter', amount: 1, unit: 'cup' },
      { name: 'Granulated Sugar', amount: 0.75, unit: 'cup' },
      { name: 'Apples', amount: 6, unit: 'large' },
      { name: 'Cinnamon', amount: 1, unit: 'tsp' },
    ]
  },
  {
    id: 'demo-6',
    name: 'Guacamole',
    originalServings: 4,
    ingredients: [
      { name: 'Avocado', amount: 3, unit: 'large' },
      { name: 'Lime Juice', amount: 2, unit: 'tbsp' },
      { name: 'Salt', amount: 0.5, unit: 'tsp' },
      { name: 'Onion', amount: 0.25, unit: 'cup' },
    ]
  },
  {
    id: 'demo-7',
    name: 'Beef Stew',
    originalServings: 6,
    ingredients: [
      { name: 'Beef Chuck', amount: 2, unit: 'lb' },
      { name: 'Potatoes', amount: 1.5, unit: 'lb' },
      { name: 'Carrots', amount: 1, unit: 'lb' },
      { name: 'Beef Broth', amount: 4, unit: 'cup' },
    ]
  },
  {
    id: 'demo-8',
    name: 'Tiramisu',
    originalServings: 8,
    ingredients: [
      { name: 'Mascarpone', amount: 500, unit: 'g' },
      { name: 'Egg', amount: 6, unit: 'large' },
      { name: 'Sugar', amount: 150, unit: 'g' },
      { name: 'Espresso', amount: 300, unit: 'ml' },
    ]
  },
  {
    id: 'demo-9',
    name: 'Banana Bread',
    originalServings: 10,
    ingredients: [
      { name: 'Bananas', amount: 3, unit: 'large' },
      { name: 'All-Purpose Flour', amount: 2, unit: 'cup' },
      { name: 'Sugar', amount: 1, unit: 'cup' },
      { name: 'Butter', amount: 0.5, unit: 'cup' },
      { name: 'Egg', amount: 2, unit: 'large' },
    ]
  },
  {
    id: 'demo-10',
    name: 'Caesar Salad',
    originalServings: 4,
    ingredients: [
      { name: 'Romaine Lettuce', amount: 2, unit: 'head' },
      { name: 'Parmesan', amount: 0.5, unit: 'cup' },
      { name: 'Olive Oil', amount: 0.5, unit: 'cup' },
      { name: 'Lemon Juice', amount: 2, unit: 'tbsp' },
    ]
  },
  {
    id: 'demo-11',
    name: 'Brownies',
    originalServings: 16,
    ingredients: [
      { name: 'Butter', amount: 1, unit: 'cup' },
      { name: 'Cocoa Powder', amount: 0.75, unit: 'cup' },
      { name: 'Sugar', amount: 2, unit: 'cup' },
      { name: 'Egg', amount: 4, unit: 'large' },
      { name: 'Flour', amount: 1, unit: 'cup' },
    ]
  },
  {
    id: 'demo-12',
    name: 'Risotto',
    originalServings: 4,
    ingredients: [
      { name: 'Arborio Rice', amount: 300, unit: 'g' },
      { name: 'Chicken Stock', amount: 1, unit: 'l' },
      { name: 'White Wine', amount: 150, unit: 'ml' },
      { name: 'Butter', amount: 60, unit: 'g' },
    ]
  },
];