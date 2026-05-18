import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CancelModal } from '../components/CancelModal';

export default function CreateRecipeStep3Screen() {
  const router = useRouter();
  const [peopleCount, setPeopleCount] = useState(1);
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);

  const increment = () => setPeopleCount(prev => prev + 1);
  const decrement = () => setPeopleCount(prev => (prev > 1 ? prev - 1 : 1));

  const handleNext = () => {
    router.push('/create-recipe-step4');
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
          <Text style={styles.title}>Será para{'\n'}quantas pessoas?</Text>
        </View>

        {/* Counter Section */}
        <View style={styles.counterCard}>
          <View style={styles.numberBox}>
            <Text style={styles.numberText}>{peopleCount}</Text>
          </View>

          <Text style={styles.personText}>Pessoa(s)</Text>

          <View style={styles.controlsRow}>
            <TouchableOpacity style={styles.controlButton} onPress={decrement}>
              <Ionicons name="remove" size={32} color="white" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.controlButton} onPress={increment}>
              <Ionicons name="add" size={32} color="white" />
            </TouchableOpacity>
          </View>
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
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
    justifyContent: 'flex-start',
  },
  chefImage: {
    width: 100,
    height: 100,
    marginRight: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#E53935',
    textAlign: 'center',
  },
  optionButton: {
    backgroundColor: '#EF3E36',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    width: '80%',
    maxWidth: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  counterCard: {
    backgroundColor: '#EF3E36',
    borderRadius: 25,
    padding: 24,
    alignItems: 'center',
    width: '80%',
    maxWidth: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  numberBox: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  numberText: {
    fontSize: 120, // Very large text
    fontWeight: '900',
    color: '#000000',
    includeFontPadding: false,
    lineHeight: 140,
  },
  personText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 16,
  },
  controlButton: {
    flex: 1,
    backgroundColor: '#C62828', // Darker red for buttons
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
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
    backgroundColor: '#C62828',
  },
  cancelButton: {
    backgroundColor: '#5D1212',
  },
  nextButton: {
    backgroundColor: '#2E7D32',
  },
});
