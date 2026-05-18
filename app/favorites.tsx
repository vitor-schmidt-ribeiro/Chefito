import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { FlatList, Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Mock data
const INITIAL_FAVORITES = [
  { id: '1', title: 'Lasanha Bolonhesa', image: require('../assets/images/Chefito_sorrindo.png') },
  { id: '2', title: 'Salada Caesar', image: require('../assets/images/Chefito_sorrindo.png') },
  { id: '3', title: 'Omelete de Queijo', image: require('../assets/images/Chefito_sorrindo.png') },
  { id: '4', title: 'Frango Grelhado', image: require('../assets/images/Chefito_sorrindo.png') },
];

export default function FavoritesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState(INITIAL_FAVORITES);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  const handleUnfavoriteClick = (id: string) => {
    setSelectedRecipeId(id);
    setModalVisible(true);
  };

  const confirmUnfavorite = () => {
    if (selectedRecipeId) {
      setFavorites(favorites.filter(item => item.id !== selectedRecipeId));
    }
    setModalVisible(false);
    setSelectedRecipeId(null);
  };

  const cancelUnfavorite = () => {
    setModalVisible(false);
    setSelectedRecipeId(null);
  };

  const renderItem = ({ item }: { item: typeof INITIAL_FAVORITES[0] }) => (
    <View style={styles.recipeCard}>
      <Image
        source={item.image}
        style={styles.recipeImage}
        contentFit="cover"
      />
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTitle}>{item.title}</Text>

        <View style={styles.recipeActions}>
          <TouchableOpacity style={styles.viewButton} onPress={() => router.push('/recipe-view')}>
            <Ionicons name="eye" size={16} color="#B71C1C" style={{ marginRight: 4 }} />
            <Text style={styles.viewButtonText}>Visualizar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleUnfavoriteClick(item.id)}>
            <Ionicons name="heart" size={24} color="#757575" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>

        {/* Custom Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton} onPress={() => router.replace('/home')}>
            <Ionicons name="home-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.titlePill}>
            <Text style={styles.titleText}>Favoritos</Text>
          </View>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="person-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* List of Favorites */}
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />

        {/* Unfavorite Confirmation Modal */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={cancelUnfavorite}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Tem certeza que{'\n'}deseja desfavoritar?</Text>

              <TouchableOpacity style={styles.modalButtonSim} onPress={confirmUnfavorite}>
                <Text style={styles.modalButtonSimText}>Sim</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalButtonCancelar} onPress={cancelUnfavorite}>
                <Text style={styles.modalButtonCancelarText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA', // Light gray background
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconButton: {
    backgroundColor: '#E53935', // Standard red
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  titlePill: {
    backgroundColor: '#E53935', // Standard red
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  titleText: {
    color: '#FFFFFF', // White text
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 40,
  },
  recipeCard: {
    backgroundColor: '#B71C1C', // Dark red background for cards
    borderRadius: 16,
    flexDirection: 'row',
    marginBottom: 16,
    overflow: 'hidden',
    height: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  recipeImage: {
    width: 80,
    height: '100%',
    backgroundColor: '#FFFFFF', // To show the white background for logo placeholder
  },
  recipeInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  recipeTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  recipeActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewButton: {
    flexDirection: 'row',
    backgroundColor: '#FFCDD2', // Light pink/red for the button
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#B71C1C',
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Dark semi-transparent overlay
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#EF3E36', // Matching other cards
    width: '100%',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 32,
  },
  modalButtonSim: {
    backgroundColor: '#6B1414', // Very dark red for "Sim"
    width: '100%',
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  modalButtonSimText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalButtonCancelar: {
    backgroundColor: '#796B6B', // Greyish brown for "Cancelar"
    width: '100%',
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
  },
  modalButtonCancelarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
