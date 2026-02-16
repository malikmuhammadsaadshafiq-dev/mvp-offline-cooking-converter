import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NeonCard } from '../components/NeonCard';
import { GlitchText } from '../components/GlitchText';
import { Toast } from '../components/Toast';
import { Storage } from '../utils/storage';
import { Recipe, RecipeIngredient } from '../types';
import { DEMO_RECIPES } from '../constants/ingredients';

export const ScalerScreen: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [originalServings, setOriginalServings] = useState('');
  const [newServings, setNewServings] = useState('');
  const [scaledIngredients, setScaledIngredients] = useState<RecipeIngredient[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const loadRecipes = async () => {
    setLoading(true);
    const data = await Storage.getRecipes();
    if (data.length === 0) {
      for (const recipe of DEMO_RECIPES) {
        await Storage.saveRecipe(recipe);
      }
      setRecipes(DEMO_RECIPES);
    } else {
      setRecipes(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadRecipes();
    setRefreshing(false);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
  };

  const selectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setOriginalServings(recipe.originalServings.toString());
    setNewServings('');
    setScaledIngredients([]);
  };

  const scaleRecipe = () => {
    if (!selectedRecipe || !originalServings || !newServings) return;
    
    const original = parseFloat(originalServings);
    const target = parseFloat(newServings);
    
    if (isNaN(original) || isNaN(target) || original <= 0) {
      showToast('Invalid serving sizes');
      return;
    }

    const ratio = target / original;
    const scaled = selectedRecipe.ingredients.map(ing => ({
      ...ing,
      amount: parseFloat((ing.amount * ratio).toFixed(2)),
    }));
    
    setScaledIngredients(scaled);
    showToast(`Scaled to ${target} servings`);
  };

  const deleteRecipe = async (id: string) => {
    Alert.alert(
      'Delete Recipe',
      'Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            await Storage.deleteRecipe(id);
            await loadRecipes();
            if (selectedRecipe?.id === id) {
              setSelectedRecipe(null);
              setScaledIngredients([]);
            }
            showToast('Recipe deleted');
          }
        },
      ]
    );
  };

  if (!selectedRecipe) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <GlitchText size={28}>RECIPE SCALER</GlitchText>
          <Text style={styles.subtitle}>Scale portions instantly</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#22d3ee" />
          }
        >
          {recipes.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="restaurant-outline" size={64} color="#22d3ee" />
              <Text style={styles.emptyText}>No recipes yet</Text>
              <Text style={styles.emptySubtext}>Pull down to refresh</Text>
            </View>
          ) : (
            recipes.map((recipe) => (
              <TouchableOpacity key={recipe.id} onPress={() => selectRecipe(recipe)}>
                <NeonCard style={styles.recipeCard}>
                  <View style={styles.recipeHeader}>
                    <Text style={styles.recipeName}>{recipe.name}</Text>
                    <TouchableOpacity 
                      onPress={() => deleteRecipe(recipe.id)}
                      style={styles.deleteButton}
                    >
                      <Ionicons name="trash" size={20} color="#ec4899" />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.recipeMeta}>
                    {recipe.originalServings} servings • {recipe.ingredients.length} ingredients
                  </Text>
                </NeonCard>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSelectedRecipe(null)} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#22d3ee" />
        </TouchableOpacity>
        <GlitchText size={20}>{selectedRecipe.name.toUpperCase()}</GlitchText>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <NeonCard style={styles.card}>
          <View style={styles.servingsRow}>
            <View style={styles.servingInput}>
              <Text style={styles.label}>Original Servings</Text>
              <TextInput
                style={styles.input}
                value={originalServings}
                onChangeText={setOriginalServings}
                keyboardType="numeric"
                placeholder="4"
                placeholderTextColor="#6b7280"
              />
            </View>
            <Ionicons name="arrow-forward" size={24} color="#22d3ee" style={styles.arrow} />
            <View style={styles.servingInput}>
              <Text style={styles.label}>New Servings</Text>
              <TextInput
                style={styles.input}
                value={newServings}
                onChangeText={setNewServings}
                keyboardType="numeric"
                placeholder="6"
                placeholderTextColor="#6b7280"
              />
            </View>
          </View>

          <TouchableOpacity style={styles.scaleButton} onPress={scaleRecipe}>
            <Text style={styles.scaleButtonText}>SCALE RECIPE</Text>
          </TouchableOpacity>
        </NeonCard>

        {scaledIngredients.length > 0 && (
          <NeonCard style={styles.resultCard}>
            <Text style={styles.resultTitle}>Scaled Ingredients</Text>
            {scaledIngredients.map((ing, idx) => (
              <View key={idx} style={styles.ingredientRow}>
                <Text style={styles.ingredientName}>{ing.name}</Text>
                <Text style={styles.ingredientAmount}>
                  {ing.amount} {ing.unit}
                </Text>
              </View>
            ))}
          </NeonCard>
        )}

        <NeonCard style={styles.card}>
          <Text style={styles.sectionTitle}>Original Recipe</Text>
          {selectedRecipe.ingredients.map((ing, idx) => (
            <View key={idx} style={styles.ingredientRow}>
              <Text style={styles.ingredientNameMuted}>{ing.name}</Text>
              <Text style={styles.ingredientAmountMuted}>
                {ing.amount} {ing.unit}
              </Text>
            </View>
          ))}
        </NeonCard>
      </ScrollView>

      <Toast 
        message={toastMessage} 
        visible={toastVisible} 
        onHide={() => setToastVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    alignItems: 'center',
  },
  subtitle: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 8,
    fontFamily: 'JetBrainsMono_400Regular',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    top: 60,
    zIndex: 10,
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    color: '#22d3ee',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    fontFamily: 'JetBrainsMono_700Bold',
  },
  emptySubtext: {
    color: '#6b7280',
    marginTop: 8,
    fontFamily: 'JetBrainsMono_400Regular',
  },
  recipeCard: {
    marginBottom: 12,
  },
  recipeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipeName: {
    color: '#ecfeff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'JetBrainsMono_700Bold',
    flex: 1,
  },
  deleteButton: {
    padding: 8,
  },
  recipeMeta: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'JetBrainsMono_400Regular',
  },
  card: {
    marginBottom: 16,
  },
  servingsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  servingInput: {
    flex: 1,
  },
  label: {
    color: '#22d3ee',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'JetBrainsMono_700Bold',
  },
  input: {
    backgroundColor: 'rgba(17, 24, 39, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
    borderRadius: 8,
    padding: 12,
    color: '#ecfeff',
    fontSize: 16,
    textAlign: 'center',
    fontFamily: 'JetBrainsMono_400Regular',
  },
  arrow: {
    marginHorizontal: 12,
    marginBottom: 20,
  },
  scaleButton: {
    backgroundColor: '#22d3ee',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#22d3ee',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  scaleButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'JetBrainsMono_700Bold',
  },
  resultCard: {
    marginBottom: 16,
    borderColor: '#ec4899',
  },
  resultTitle: {
    color: '#ec4899',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    fontFamily: 'JetBrainsMono_700Bold',
  },
  sectionTitle: {
    color: '#22d3ee',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    fontFamily: 'JetBrainsMono_700Bold',
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(34, 211, 238, 0.1)',
  },
  ingredientName: {
    color: '#ecfeff',
    fontSize: 14,
    fontFamily: 'JetBrainsMono_400Regular',
    flex: 1,
  },
  ingredientAmount: {
    color: '#22d3ee',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'JetBrainsMono_700Bold',
  },
  ingredientNameMuted: {
    color: '#6b7280',
    fontSize: 14,
    fontFamily: 'JetBrainsMono_400Regular',
    flex: 1,
  },
  ingredientAmountMuted: {
    color: '#6b7280',
    fontSize: 14,
    fontFamily: 'JetBrainsMono_400Regular',
  },
});