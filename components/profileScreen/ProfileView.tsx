import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { auth } from "../firebase/firebaseConfig";

interface Props {
  profileData: any;
  onEdit: () => void;
}

export default function ProfileView({ profileData, onEdit }: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: profileData?.photoUrl || "https://via.placeholder.com/120" }} style={styles.profilePhoto} />
      <Text style={styles.name}>{profileData?.name}</Text>

      <Text>Email: {profileData?.email}</Text>
      <Text>Endereço: {profileData?.address}</Text>
      <Text>Nascimento: {profileData?.birthdate}</Text>

      <TouchableOpacity style={styles.button} onPress={onEdit}>
        <Text style={styles.buttonText}>Editar Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "#E53935" }]} onPress={() => auth.signOut()}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  profilePhoto: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  button: { backgroundColor: "#4CAF50", padding: 12, borderRadius: 8, marginTop: 10, width: "60%", alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
