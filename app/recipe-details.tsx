import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { UnfavoriteModal } from '../components/UnfavoriteModal';

export default function RecipeDetailsScreen() {
  const router = useRouter();
  const [isFavorited, setIsFavorited] = useState(true);
  const [isUnfavoriteModalVisible, setIsUnfavoriteModalVisible] = useState(false);

  const toggleFavorite = () => {
    if (isFavorited) {
      setIsUnfavoriteModalVisible(true);
    } else {
      setIsFavorited(true);
    }
  };

  const confirmUnfavorite = () => {
    setIsFavorited(false);
    setIsUnfavoriteModalVisible(false);
  };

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
          <TouchableOpacity style={styles.homeButton} onPress={() => router.replace('/home')}>
            <View style={styles.homeIconBg}>
              <Ionicons name="home" size={24} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Title Bar */}
        <View style={styles.titleBar}>
          <Text style={styles.recipeTitle}>Marmita Fitness</Text>
          <TouchableOpacity onPress={toggleFavorite}>
            <Ionicons 
              name={isFavorited ? "heart" : "heart-outline"} 
              size={32} 
              color="white" 
              style={styles.heartIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Content Section */}
        <View style={styles.content}>
          {/* Stats Row */}
          <View style={styles.statsRow}>
            <Text style={styles.statText}>Tempo estimado: 45min</Text>
            <View style={styles.statDivider} />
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

      <UnfavoriteModal 
        visible={isUnfavoriteModalVisible} 
        onConfirm={confirmUnfavorite} 
        onCancel={() => setIsUnfavoriteModalVisible(false)} 
      />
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
    height: 300,
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: '100%',
  },
  homeButton: {
    position: 'absolute',
    top: 60,
    left: 20,
  },
  homeIconBg: {
    backgroundColor: '#EF3E36',
    padding: 10,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  titleBar: {
    backgroundColor: '#EF3E36',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  recipeTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  heartIcon: {
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  content: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  statText: {
    color: '#E53935',
    fontSize: 16,
    fontWeight: '500',
  },
  statDivider: {
    width: 2,
    height: 16,
    backgroundColor: '#E53935',
    marginHorizontal: 15,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#E53935',
    marginBottom: 15,
  },
  list: {
    gap: 8,
  },
  listItem: {
    fontSize: 18,
    color: '#EF3E36',
    fontWeight: '500',
  },
  prepStep: {
    marginBottom: 20,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E53935',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    color: '#EF3E36',
    lineHeight: 22,
    textAlign: 'justify',
  },
});
