import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

export default function RecipeLoadingScreen() {
  const router = useRouter();

  useEffect(() => {
    // Simulate generation delay
    const timer = setTimeout(() => {
      router.replace('/recipe-details');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        
        {/* Chef Logo */}
        <Image 
          source={require('../assets/images/Chefito_piscando.png')} 
          style={styles.chefImage}
          contentFit="contain"
        />

        {/* Title */}
        <Text style={styles.title}>Gerando receita</Text>

        {/* Status Messages */}
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>Analisando ingredientes...</Text>
          <Text style={styles.statusText}>Combinando sabores...</Text>
          <Text style={styles.statusText}>Criando a melhor opção...</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  chefImage: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  statusContainer: {
    alignItems: 'center',
    gap: 10,
  },
  statusText: {
    fontSize: 18,
    color: '#E53935',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
