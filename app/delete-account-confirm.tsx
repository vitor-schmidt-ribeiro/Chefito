import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

export default function DeleteAccountConfirmScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        
        <View style={styles.content}>
          {/* We'd ideally use a specific image of the sad chef. Using placeholder for now */}
          <Image 
            source={require('../assets/images/Chefito_triste.png')} 
            style={styles.chefImage}
            contentFit="contain"
          />
          
          <Text style={styles.titlePoxa}>Poxa...</Text>
          <Text style={styles.titleCerteza}>Tem certeza?</Text>
          
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.simButton} onPress={() => router.push('/delete-account-success')}>
              <Text style={styles.simButtonText}>Sim</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelarButton} onPress={() => router.back()}>
              <Text style={styles.cancelarButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 30,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  chefImage: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  titlePoxa: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 8,
  },
  titleCerteza: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonsContainer: {
    width: '100%',
    gap: 16,
  },
  simButton: {
    backgroundColor: '#8A6767', // Greyish brown
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  simButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  cancelarButton: {
    backgroundColor: '#6B1414', // Dark red
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  cancelarButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});
