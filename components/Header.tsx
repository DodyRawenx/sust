import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useRouter } from "expo-router";

interface HeaderProps {
  onNotifPress: () => void;
  
}

export default function Header({ onNotifPress }: HeaderProps) {
 const router = useRouter();
 
 return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.headerButton}>
        <Text style={styles.hamburger}>☰</Text>
      </TouchableOpacity>

      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.iconButton} onPress={onNotifPress}>
          <Text style={styles.iconText}>🔔</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} onPress={() => router.push("/profileScreen")}>
          <Image
            source={{ uri: 'https://placekitten.com/100/100' }}
            style={styles.profile}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop:33,
    height: 87, 
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f7f6f2',
    borderBottomLeftRadius: 3, // deixa arredondado
    borderBottomRightRadius: 3, // deixa arredondado
    elevation: 4, // sombra no Android
    shadowColor: '#000', // sombra no iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  headerButton: { padding: 8 },
  hamburger: { fontSize: 26, color: '#2f4f3f' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  iconButton: { marginLeft: 8, padding: 4 },
  iconText: { fontSize: 20 },
  profile: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#ddd' },
});
