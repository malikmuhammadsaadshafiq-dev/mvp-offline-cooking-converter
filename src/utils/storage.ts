import AsyncStorage from '@react-native-async-storage/async-storage';
import { Conversion, Recipe } from '../types';

const FAVORITES_KEY = '@cooking_converter_favorites';
const RECIPES_KEY = '@cooking_converter_recipes';
const INITIALIZED_KEY = '@cooking_converter_initialized';

export const Storage = {
  async getFavorites(): Promise<Conversion[]> {
    const data = await AsyncStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },

  async saveFavorite(conversion: Conversion): Promise<void> {
    const favorites = await this.getFavorites();
    const exists = favorites.find(f => f.id === conversion.id);
    if (!exists) {
      favorites.unshift(conversion);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  },

  async deleteFavorite(id: string): Promise<void> {
    const favorites = await this.getFavorites();
    const filtered = favorites.filter(f => f.id !== id);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
  },

  async getRecipes(): Promise<Recipe[]> {
    const data = await AsyncStorage.getItem(RECIPES_KEY);
    return data ? JSON.parse(data) : [];
  },

  async saveRecipe(recipe: Recipe): Promise<void> {
    const recipes = await this.getRecipes();
    recipes.unshift(recipe);
    await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
  },

  async deleteRecipe(id: string): Promise<void> {
    const recipes = await this.getRecipes();
    const filtered = recipes.filter(r => r.id !== id);
    await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify(filtered));
  },

  async isInitialized(): Promise<boolean> {
    const data = await AsyncStorage.getItem(INITIALIZED_KEY);
    return data === 'true';
  },

  async setInitialized(): Promise<void> {
    await AsyncStorage.setItem(INITIALIZED_KEY, 'true');
  },

  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove([FAVORITES_KEY, RECIPES_KEY, INITIALIZED_KEY]);
  }
};