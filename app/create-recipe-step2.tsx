import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CancelModal } from '../components/CancelModal';

export default function CreateRecipeStep2Screen() {
  const router = useRouter();
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);

  const options = [
    'Saudável',
    'Econômica',
    'Alta em proteína',
    'Baixa caloria',
    'Prática',
    'Tanto faz',
  ];

  const toggleOption = (option: string) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter(item => item !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const handleNext = () => {
    // In a real app, ensure at least 1 option is selected and save state
    if (selectedOptions.length > 0 || options.includes('Tanto faz')) {
      router.push('/create-recipe-step3');
    } else {
      // Just proceed for prototype purposes
      router.push('/create-recipe-step3');
    }
  };

  const confirmCancel = () => {
    setIsCancelModalVisible(false);
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container} bounces={false}>

        {/* Header Section */}
        <View style={styles.header}>
          <Image
            source={require('../assets/images/Chefito_sorrindo.png')}
            style={styles.chefImage}
            contentFit="contain"
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Qual o objetivo{'\n'}da sua receita?</Text>
          </View>
        </View>

        {/* Options Section */}
        <View style={styles.optionsContainer}>
          {options.map((option, index) => {
            const isSelected = selectedOptions.includes(option);
            return (
              <TouchableOpacity
                key={index}
                style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
                onPress={() => toggleOption(option)}
                activeOpacity={0.7}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

      </ScrollView>

      <View style={styles.footer}>
        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={[styles.navButton, styles.backButton]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.navButton, styles.cancelButton]} onPress={() => setIsCancelModalVisible(true)}>
            <Ionicons name="close" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.navButton, styles.nextButton]} onPress={handleNext}>
            <Ionicons name="arrow-forward" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <CancelModal
        visible={isCancelModalVisible}
        onConfirm={confirmCancel}
        onCancel={() => setIsCancelModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 40,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#E53935',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#E53935',
    fontStyle: 'italic',
  },
  chefImage: {
    width: 80,
    height: 80,
    marginRight: 20,
  },
  optionsContainer: {
    width: '100%',
    paddingHorizontal: 10,
    gap: 16,
  },
  optionButton: {
    backgroundColor: '#EF3E36',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  optionButtonSelected: {
    backgroundColor: '#B71C1C', // Darker red when selected
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomNav: {
    marginTop: 'auto',
    paddingTop: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    width: '100%',
  },
  navButton: {
    flex: 1,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  backButton: {
    backgroundColor: '#C62828', // Medium-dark red
  },
  cancelButton: {
    backgroundColor: '#5D1212', // Very dark red/brown
  },
  nextButton: {
    backgroundColor: '#2E7D32', // Green
  },
});
