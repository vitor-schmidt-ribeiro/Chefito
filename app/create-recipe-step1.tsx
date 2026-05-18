import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CancelModal } from '../components/CancelModal';

export default function CreateRecipeStep1Screen() {
  const router = useRouter();
  const [isCancelModalVisible, setIsCancelModalVisible] = React.useState(false);

  const options = [
    'Lanche rápido',
    'Refeição principal',
    'Marmita',
    'Café da manhã',
    'Jantar leve',
    'Sobremesa',
  ];

  const handleSelectOption = (option: string) => {
    // In a real app, save the selection to context/state here
    router.push('/create-recipe-step2');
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
          <Text style={styles.title}>O que você{'\n'}deseja cozinhar?</Text>
        </View>

        {/* Options Section */}
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionButton}
              onPress={() => handleSelectOption(option)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      <View style={styles.footer}>
        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setIsCancelModalVisible(true)}>
            <Ionicons name="close" size={24} color="white" style={styles.cancelIcon} />
            <Text style={styles.cancelText}>Cancelar</Text>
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
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
    justifyContent: 'flex-start',
  },
  chefImage: {
    width: 100,
    height: 100,
    marginRight: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#E53935',
    flexShrink: 1,
  },
  optionsContainer: {
    width: '100%',
    paddingHorizontal: 10,
    gap: 16, // Adds space between buttons vertically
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
  optionText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomNav: {
    marginTop: 'auto', // Pushes to the bottom
    paddingTop: 20,
    alignItems: 'center',
    width: '100%',
  },
  cancelButton: {
    backgroundColor: '#6B1414', // Darker red/brown
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  cancelIcon: {
    marginRight: 8,
  },
  cancelText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
