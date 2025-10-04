import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { useRouter } from "expo-router";


interface GardenCardProps {
  onPress: () => void;
}

export default function GardenCard({ onPress }: GardenCardProps) {
  const router = useRouter();
  
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.gardenCardWrapper}
      onPress={() => router.push("/jardim")}
    >
      <Image
        source={require('../assets/images/sim.jpg')}
        style={{ width: '100%', height: '100%' }}
        resizeMode="cover"
      />

      <BlurView intensity={80} tint="dark" style={[StyleSheet.absoluteFillObject]}>
        <View style={styles.blurOverlay}>
          <Text style={styles.gardenText}>Jardim{"\n"}comunitário</Text>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gardenCardWrapper: {
    marginTop: 19,
    marginLeft:40,
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    height: 150,
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
  },
  blurOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', justifyContent: 'center', alignItems: 'center' },
  gardenText: { fontSize: 32, textAlign: 'center', color: '#fff', fontWeight: '600' },
});
