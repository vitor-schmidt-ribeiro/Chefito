import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

export default function EditEmailSuccessScreen() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to my-account after 3 seconds
    const timer = setTimeout(() => {
      router.replace('/my-account');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        
        <View style={styles.content}>
          <Image 
            source={require('../assets/images/Chefito_piscando.png')} 
            style={styles.chefImage}
            contentFit="contain"
          />
          
          <Text style={styles.mainTitle}>E-mail alterado com sucesso!</Text>
          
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
    width: 250,
    height: 250,
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 40,
  },
  redirectText: {
    fontSize: 16,
    color: '#E53935',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
