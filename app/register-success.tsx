import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function RegisterSuccessScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams();

  // Extract first name for the welcome message
  const firstName = name ? String(name).split(' ')[0] : 'Usuário';

  useEffect(() => {
    // Redirect to home after 3 seconds
    const timer = setTimeout(() => {
      // replace instead of push so the user can't go back to the success screen
      router.replace('/home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>

        <View style={styles.content}>
          {/* We'd ideally use a specific image of the chef making an OK sign. Using placeholder for now */}
          <Image
            source={require('../assets/images/Chefito_check.png')}
            style={styles.chefImage}
            contentFit="contain"
          />

          <Text style={styles.mainTitle}>Será um prazer te ajudar!</Text>
          <Text style={styles.welcomeText}>Seja bem-vindo(a) {firstName}</Text>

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
    marginBottom: 10,
  },
  welcomeText: {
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
