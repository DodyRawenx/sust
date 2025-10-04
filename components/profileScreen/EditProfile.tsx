import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { db, storage, auth } from "../firebase/firebaseConfig";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

interface Props {
  profileData: any;
  onCancel: () => void;
}

export default function EditProfile({ profileData, onCancel }: Props) {
  const [name, setName] = useState(profileData?.name || "");
  const [address, setAddress] = useState(profileData?.address || "");
  const [birthdate, setBirthdate] = useState(profileData?.birthdate || "");
  const [photoUri, setPhotoUri] = useState<string | null>(profileData?.photoUrl || null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const saveProfile = async () => {
    if (!name || !address || !birthdate) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }
    try {
      let photoUrl = profileData.photoUrl || null;
      if (photoUri && photoUri !== profileData.photoUrl) {
        const storageRef = ref(storage, `users/${auth.currentUser?.uid}/profile.jpg`);
        const img = await fetch(photoUri);
        const bytes = await img.blob();
        await uploadBytes(storageRef, bytes);
        photoUrl = await getDownloadURL(storageRef);
      }
      await setDoc(doc(db, "users", auth.currentUser!.uid), {
        name,
        address,
        birthdate,
        photoUrl,
        email: auth.currentUser?.email,
        updatedAt: serverTimestamp(),
      });
      Alert.alert("Sucesso", "Perfil atualizado!");
      onCancel();
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={pickImage}>
        <Image source={{ uri: photoUri || "https://via.placeholder.com/120" }} style={styles.profilePhoto} />
      </TouchableOpacity>

      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Nome" />
      <TextInput value={address} onChangeText={setAddress} style={styles.input} placeholder="Endereço" />
      <TextInput value={birthdate} onChangeText={setBirthdate} style={styles.input} placeholder="Nascimento" />

      <TouchableOpacity style={styles.button} onPress={saveProfile}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "#999" }]} onPress={onCancel}>
        <Text style={styles.buttonText}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  profilePhoto: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10, width: "80%" },
  button: { backgroundColor: "#4CAF50", padding: 12, borderRadius: 8, marginTop: 10, width: "60%", alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
