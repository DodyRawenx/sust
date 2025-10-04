import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { auth, db, storage } from "../firebase/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDocs, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

interface Props {
  switchToLogin: () => void;
}

export default function RegisterForm({ switchToLogin }: Props) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [birthdate, setBirthdate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [gardens, setGardens] = useState<{ id: string; name: string }[]>([]);
  const [selectedGarden, setSelectedGarden] = useState("");

  // Carregar lista de jardins do Firestore
  useEffect(() => {
    const fetchGardens = async () => {
      const querySnapshot = await getDocs(collection(db, "gardens"));
      const gardenList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
      }));
      setGardens(gardenList);
    };
    fetchGardens();
  }, []);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permissão negada", "É necessário permitir acesso às fotos.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleRegister = async () => {
    if (!name || !email || !password || !address || !birthdate || !selectedGarden) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;

      let photoUrl: string | null = null;
      if (photoUri) {
        const storageRef = ref(storage, `users/${newUser.uid}/profile.jpg`);
        const img = await fetch(photoUri);
        const bytes = await img.blob();
        await uploadBytes(storageRef, bytes);
        photoUrl = await getDownloadURL(storageRef);
      }

      await setDoc(doc(db, "users", newUser.uid), {
        name,
        email,
        address,
        birthdate: birthdate.toISOString().split("T")[0], // salva como "YYYY-MM-DD"
        garden: selectedGarden,
        photoUrl,
        createdAt: serverTimestamp(),
      });

      Alert.alert("Sucesso", "Cadastro realizado!");
      setName(""); setEmail(""); setPassword(""); setAddress(""); setBirthdate(null); setPhotoUri(null); setSelectedGarden("");

    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>

      <TouchableOpacity onPress={pickImage} style={styles.photoButton}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} />
        ) : (
          <Text style={styles.photoText}>Escolher Foto</Text>
        )}
      </TouchableOpacity>

      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Nome completo" />
      <TextInput value={address} onChangeText={setAddress} style={styles.input} placeholder="Bairro, Cidade" />

      {/* Data de nascimento */}
      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateButton}>
        <Text>{birthdate ? birthdate.toLocaleDateString() : "Selecionar Data de Nascimento"}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={birthdate || new Date(2000, 0, 1)}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setBirthdate(selectedDate);
          }}
        />
      )}

      {/* Jardim */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedGarden}
          onValueChange={(itemValue) => setSelectedGarden(itemValue)}
        >
          <Picker.Item label="Selecione um jardim" value="" />
          {gardens.map((g) => (
            <Picker.Item key={g.id} label={g.name} value={g.id} />
          ))}
        </Picker>
      </View>

      <TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="Email" />
      <TextInput value={password} onChangeText={setPassword} style={styles.input} placeholder="Senha" secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={switchToLogin}>
        <Text style={styles.switchText}>Já tem conta? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", borderRadius: 16, padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderRadius: 8, marginBottom: 15, padding: 10 },
  button: { backgroundColor: "#4CAF50", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center" },
  switchText: { color: "#4CAF50", marginTop: 20, textAlign: "center" },
  photoButton: { width: 100, height: 100, borderRadius: 50, backgroundColor: "#ddd", justifyContent: "center", alignItems: "center", alignSelf: "center", marginBottom: 15 },
  photo: { width: 100, height: 100, borderRadius: 50 },
  photoText: { color: "#555" },
  dateButton: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 15, alignItems: "center" },
  pickerContainer: { borderWidth: 1, borderRadius: 8, marginBottom: 15 },
});
