import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CancelModal } from '../components/CancelModal';

export default function CreateRecipeStep9Screen() {
  const router = useRouter();
  const [ingredients, setIngredients] = useState('');
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);

  const handleFinish = () => {
    // In a real app, trigger recipe generation here
    router.replace('/recipe-loading');
  };

  const handleSkip = () => {
    router.replace('/recipe-loading');
  };

  const handleCancel = () => {
    setIsCancelModalVisible(true);
  };

  const confirmCancel = () => {
    setIsCancelModalVisible(false);
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container} bounces={false}>

        <View style={styles.header}>
          <Image
            source={require('../assets/images/Chefito_sorrindo.png')}
            style={styles.chefImage}
            contentFit="contain"
          />
          <Text style={styles.title}>Quer adicionar{'\n'}mais algum ingrediente?</Text>
        </View>

        {/* Input Card */}
        <View style={styles.inputCard}>
          <Text style={styles.cardTitle}>Digite aqui...</Text>
          <Text style={styles.cardSubtitle}>
            Coloque a quantidade e o ingrediente.{'\n'}
            Separe cada ingrediente com virgula.{'\n'}
            Quanto mais detalhado, melhor ;)
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Ex: Temperos, óleo, sal..."
              placeholderTextColor="#999"
              value={ingredients}
              onChangeText={setIngredients}
            />
          </View>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        {/* Skip Button */}
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip} activeOpacity={0.8}>
          <Text style={styles.skipText}>Pular</Text>
          <Ionicons name="arrow-forward" size={24} color="white" />
        </TouchableOpacity>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={[styles.navButton, styles.backButton]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.navButton, styles.cancelButton]} onPress={handleCancel}>
            <Ionicons name="close" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.navButton, styles.nextButton]} onPress={handleFinish}>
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
    paddingBottom: 20,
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
    textAlign: 'left',
    flex: 1,
    lineHeight: 34,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  inputCard: {
    backgroundColor: '#EF3E36',
    width: '100%',
    borderRadius: 25,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    marginBottom: 10,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  inputContainer: {
    backgroundColor: '#F8F9FA',
    width: '100%',
    height: 300,
    borderRadius: 20,
    padding: 15,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    textAlignVertical: 'top',
  },
  skipButton: {
    backgroundColor: '#8B6F6F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 20,
    marginBottom: 15,
    gap: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  skipText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  bottomNav: {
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
