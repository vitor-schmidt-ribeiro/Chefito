import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function EditEmailCodeScreen() {
  const router = useRouter();

  // Mock code data
  const [code, setCode] = useState('');

  const handleUpdate = () => {
    // Logic to verify code and go to success screen
    router.replace('/edit-email-success');
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
        
        {/* Custom Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.replace('/home')}>
            <Ionicons name="home-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.titlePill}>
            <Text style={styles.titleText}>Minha Conta</Text>
          </View>

          <TouchableOpacity style={styles.iconButton} onPress={() => router.replace('/login')}>
            <Ionicons name="log-out-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Data Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>Meus dados</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Insira o código recebido</Text>
            <TextInput
              style={styles.input}
              value={code}
              onChangeText={setCode}
              placeholder="*************"
              placeholderTextColor="#EF9A9A"
              keyboardType="number-pad"
              secureTextEntry={true}
            />
          </View>

          <TouchableOpacity 
            style={[styles.mainActionButton, styles.updateButton]} 
            onPress={handleUpdate}
            activeOpacity={0.8}
          >
            <Text style={styles.mainActionButtonText}>Atualizar</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.mainActionButton, styles.cancelButton]} 
            onPress={handleCancel}
            activeOpacity={0.8}
          >
            <Text style={styles.mainActionButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  iconButton: {
    backgroundColor: '#EF3E36',
    width: 48,
    height: 48,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  titlePill: {
    backgroundColor: '#EF3E36',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardContainer: {
    backgroundColor: '#EF3E36',
    borderRadius: 25,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#E53935',
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
  mainActionButton: {
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  updateButton: {
    backgroundColor: '#2E7D32', // Green matching image
  },
  cancelButton: {
    backgroundColor: '#5D1212', // Dark Red matching image
  },
  mainActionButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
