import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RecipeViewScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container} bounces={false}>
        
        {/* Top Image Section */}
        <View style={styles.imageContainer}>
          <Image 
            source={require('../assets/images/marmita.png')} 
            style={styles.recipeImage}
            contentFit="cover"
          />
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <View style={styles.backIconBg}>
              <Ionicons name="arrow-back" size={30} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Title Bar */}
        <View style={styles.titleBar}>
          <Text style={styles.recipeTitle}>Marmita Fitness</Text>
        </View>

        {/* Content Section */}
        <View style={styles.content}>
          {/* Stats Row */}
          <View style={styles.statsRow}>
            <Text style={styles.statText}>Tempo estimado: 45min</Text>
            <Text style={styles.statDivider}> | </Text>
            <Text style={styles.statText}>Dificuldade: Médio</Text>
          </View>

          {/* Ingredients Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredientes</Text>
            <View style={styles.list}>
              <Text style={styles.listItem}>• Ingrediente 1</Text>
              <Text style={styles.listItem}>• Ingrediente 2</Text>
              <Text style={styles.listItem}>• Ingrediente 3</Text>
              <Text style={styles.listItem}>• Ingrediente 4</Text>
            </View>
          </View>

          {/* Preparation Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Modo de Preparo</Text>
            
            <View style={styles.prepStep}>
              <Text style={styles.stepTitle}>1. Lorem ipsum:</Text>
              <Text style={styles.stepDescription}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed malesuada odio felis, commodo maximus odio congue sed.
              </Text>
            </View>

            <View style={styles.prepStep}>
              <Text style={styles.stepTitle}>2. Phasellus malesuada:</Text>
              <Text style={styles.stepDescription}>
                Phasellus malesuada urna id nibh vehicula suscipit vitae vel lorem. In pretium aliquam quam id molestie.
              </Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flexGrow: 1,
  },
  imageContainer: {
    width: '100%',
    height: 350,
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
  },
  backIconBg: {
    backgroundColor: '#EF3E36',
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  titleBar: {
    backgroundColor: '#EF3E36',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  recipeTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  statText: {
    color: '#EF3E36',
    fontSize: 16,
    fontWeight: '500',
  },
  statDivider: {
    color: '#EF3E36',
    fontSize: 16,
    fontWeight: '500',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#EF3E36',
    marginBottom: 15,
  },
  list: {
    gap: 8,
  },
  listItem: {
    fontSize: 20,
    color: '#EF3E36',
    fontWeight: '500',
  },
  prepStep: {
    marginBottom: 25,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#EF3E36',
    marginBottom: 10,
  },
  stepDescription: {
    fontSize: 18,
    color: '#EF3E36',
    lineHeight: 24,
    textAlign: 'left',
  },
});
