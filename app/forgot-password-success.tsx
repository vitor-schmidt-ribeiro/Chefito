import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ForgotPasswordSuccessScreen() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to login after 3 seconds
    const timer = setTimeout(() => {
      // replace instead of push so the user can't go back to the success screen
      router.replace('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>

        <View style={styles.content}>
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/images/Chefito_like.png')}
              style={styles.chefImage}
              contentFit="contain"
            />
          </View>

          <Text style={styles.mainTitle}>Senha alterada{'\n'}com sucesso!</Text>

          <Text style={styles.redirectText}>Você será redirecionado(a)</Text>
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
  imageContainer: {
    position: 'relative',
    marginBottom: 40,
  },
  chefImage: {
    width: 180,
    height: 180,
  },
  iconOverlay: {
    position: 'absolute',
    bottom: -10,
    left: -20,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 30,
    padding: 5,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '900',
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
