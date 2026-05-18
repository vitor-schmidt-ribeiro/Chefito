import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function SplashScreen() {
  const router = useRouter();
  // Start scale at 0 (invisible/tiny)
  const scaleAnim = useRef(new Animated.Value(0)).current;
  // Opacity fade in for smoother effect
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Run the animation
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 10,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start(() => {
      // After animation finishes, wait a short moment then go to login
      setTimeout(() => {
        router.replace('/login');
      }, 1500);
    });
  }, [opacityAnim, router, scaleAnim]);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Animated.Image 
        // Replace this source with your actual local logo: require('../assets/images/logo.png')
        source={require('../assets/images/Logo Chefito.png')} 
        style={[
          styles.logo,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // white background for the splash
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 250,
    height: 250,
  },
});
