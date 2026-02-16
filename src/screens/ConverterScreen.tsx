import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { NeonCard } from '../components/NeonCard';
import { GlitchText } from '../components/GlitchText';
import { Toast } from '../components/Toast';
import { INGREDIENTS, UNITS } from '../constants/ingredients';
import { Storage } from '../utils/storage';
import { Conversion } from '../types';

export const ConverterScreen: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [fromUnit, setFromUnit] = useState('cup');
  const [toUnit, setToUnit] = useState('g');
  const [selectedIngredient, setSelectedIngredient] = useState(INGREDIENTS[0].id);
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setToastVisible(true);
  };

  const convert = useCallback(() => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      showToast('Please enter a valid amount', 'error');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const from = UNITS.find(u => u.id === fromUnit);
      const to = UNITS.find(u => u.id === toUnit);
      const ingredient = INGREDIENTS.find(i => i.id === selectedIngredient);

      if (!from || !to || !ingredient) {
        setLoading(false);
        return;
      }

      let resultValue = 0;

      if (from.type === 'volume' && to.type === 'weight') {
        const ml = value * from.factor;
        const grams = ml * ingredient.density;
        resultValue = grams / to.factor;
      } else if (from.type === 'weight' && to.type === 'volume') {
        const grams = value * from.factor;
        const ml = grams / ingredient.density;
        resultValue = ml / to.factor;
      } else if (from.type === 'volume' && to.type === 'volume') {
        const ml = value * from.factor;
        resultValue = ml / to.factor;
      } else {
        const grams = value * from.factor;
        resultValue = grams / to.factor;
      }

      setResult(parseFloat(resultValue.toFixed(2)));
      setLoading(false);
    }, 400);
  }, [amount, fromUnit, toUnit, selectedIngredient]);

  const saveConversion = async () => {
    if (result === null) return;
    
    const ingredient = INGREDIENTS.find(i => i.id === selectedIngredient);
    const from = UNITS.find(u => u.id === fromUnit);
    const to = UNITS.find(u => u.id === toUnit);
    
    if (!ingredient || !from || !to) return;

    const conversion: Conversion = {
      id: Date.now().toString(),
      fromValue: parseFloat(amount),
      fromUnit: from.symbol,
      toValue: result,
      toUnit: to.symbol,
      ingredientId: ingredient.id,
      ingredientName: ingredient.name,
      timestamp: Date.now(),
    };

    await Storage.saveFavorite(conversion);
    showToast('Saved to favorites!');
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setResult(null);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <GlitchText size={28}>COOKING CONVERTER</GlitchText>
          <Text style={styles.subtitle}>Offline • Precise • Cyberpunk</Text>
        </View>

        <NeonCard style={styles.card}>
          <Text style={styles.label}>Amount</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            placeholder="e.g. 2.5"
            placeholderTextColor="#6b7280"
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>Ingredient</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedIngredient}
              onValueChange={(itemValue) => setSelectedIngredient(itemValue)}
              style={styles.picker}
              dropdownIconColor="#22d3ee"
            >
              {INGREDIENTS.map((ing) => (
                <Picker.Item key={ing.id} label={ing.name} value={ing.id} color="#ecfeff" />
              ))}
            </Picker>
          </View>

          <View style={styles.row}>
            <View style={styles.half}>
              <Text style={styles.label}>From</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={fromUnit}
                  onValueChange={setFromUnit}
                  style={styles.picker}
                  dropdownIconColor="#22d3ee"
                >
                  {UNITS.map((u) => (
                    <Picker.Item key={u.id} label={`${u.name} (${u.symbol})`} value={u.id} color="#ecfeff" />
                  ))}
                </Picker>
              </View>
            </View>

            <TouchableOpacity style={styles.swapButton} onPress={swapUnits}>
              <Ionicons name="swap-horizontal" size={24} color="#000" />
            </TouchableOpacity>

            <View style={styles.half}>
              <Text style={styles.label}>To</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={toUnit}
                  onValueChange={setToUnit}
                  style={styles.picker}
                  dropdownIconColor="#22d3ee"
                >
                  {UNITS.map((u) => (
                    <Picker.Item key={u.id} label={`${u.name} (${u.symbol})`} value={u.id} color="#ecfeff" />
                  ))}
                </Picker>
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.convertButton}
            onPress={convert}
            activeOpacity={0.8}
          >
            <Text style={styles.convertButtonText}>CONVERT</Text>
          </TouchableOpacity>

          {loading && (
            <ActivityIndicator size="large" color="#22d3ee" style={styles.loader} />
          )}

          {result !== null && !loading && (
            <NeonCard style={styles.resultCard} glowColor="#ec4899">
              <Text style={styles.resultLabel}>Result</Text>
              <Text style={styles.resultValue}>
                {amount} {UNITS.find(u => u.id === fromUnit)?.symbol} = {result} {UNITS.find(u => u.id === toUnit)?.symbol}
              </Text>
              <Text style={styles.resultDetail}>
                of {INGREDIENTS.find(i => i.id === selectedIngredient)?.name}
              </Text>
              <TouchableOpacity style={styles.saveButton} onPress={saveConversion}>
                <Ionicons name="heart" size={20} color="#000" />
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </NeonCard>
          )}
        </NeonCard>
      </ScrollView>

      <Toast 
        message={toastMessage} 
        visible={toastVisible} 
        onHide={() => setToastVisible(false)}
        type={toastType}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  subtitle: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 8,
    fontFamily: 'JetBrainsMono_400Regular',
  },
  card: {
    marginBottom: 16,
  },
  label: {
    color: '#22d3ee',
    fontSize: 14,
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
    marginBottom: 16,
    fontFamily: 'JetBrainsMono_400Regular',
  },
  pickerContainer: {
    backgroundColor: 'rgba(17, 24, 39, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
  },
  picker: {
    color: '#ecfeff',
    height: 50,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  half: {
    flex: 1,
  },
  swapButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22d3ee',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    marginBottom: 24,
    shadowColor: '#22d3ee',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  convertButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#22d3ee',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  convertButtonText: {
    color: '#22d3ee',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'JetBrainsMono_700Bold',
    letterSpacing: 2,
  },
  loader: {
    marginTop: 20,
  },
  resultCard: {
    marginTop: 20,
    alignItems: 'center',
    borderColor: '#ec4899',
  },
  resultLabel: {
    color: '#ec4899',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'JetBrainsMono_700Bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  resultValue: {
    color: '#ecfeff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: 'JetBrainsMono_700Bold',
    textAlign: 'center',
  },
  resultDetail: {
    color: '#6b7280',
    fontSize: 14,
    marginBottom: 16,
    fontFamily: 'JetBrainsMono_400Regular',
  },
  saveButton: {
    backgroundColor: '#22d3ee',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 8,
  },
  saveButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontFamily: 'JetBrainsMono_700Bold',
  },
});