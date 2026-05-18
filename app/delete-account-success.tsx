import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

export default function DeleteAccountSuccessScreen() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to login after 3 seconds
    const timer = setTimeout(() => {
      // replace instead of push so the user can't go back
      router.replace('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        
        <View style={styles.content}>
          {/* We'd ideally use a specific image of the happy chef. Using placeholder for now */}
          <Image 
            source={require('../assets/images/Chefito_triste.png')} 
            style={styles.chefImage}
            contentFit="contain"
          />
          
          <Text style={styles.mainTitle}>Foi um prazer te ajudar!</Text>
          <Text style={styles.subtitle}>Estarei sempre à disposição ;)</Text>
          
          <Text style={styles.redirectText}>Você será redirecionado(a)...</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  chefImage: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 30,
  },
  redirectText: {
    fontSize: 16,
    color: '#E53935',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
