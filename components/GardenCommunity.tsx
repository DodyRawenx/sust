import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, Image, StyleSheet } from "react-native";
import { db } from "./firebase/firebaseConfig"; // removi auth
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";

type Post = {
  id: string;
  userName: string;
  text: string;
  imageUrl?: string;
  createdAt: any;
};

export default function GardenCommunity({ gardenId }: { gardenId: string }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState("");

  useEffect(() => {
    // Consulta posts do jardim
    const q = query(
      collection(db, "gardens", gardenId, "posts"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Post[];
      setPosts(data);
    });

    return () => unsubscribe();
  }, [gardenId]);

  const handleAddPost = async () => {
    if (!newPost.trim()) return;

    await addDoc(collection(db, "gardens", gardenId, "posts"), {
      userName: "Usuário Anônimo",
      text: newPost,
      createdAt: serverTimestamp(),
    });

    setNewPost("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌱 Comunidade do Jardim</Text>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <Text style={styles.user}>{item.userName}</Text>
            <Text>{item.text}</Text>
            {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.image} />}
          </View>
        )}
      />

      <TextInput
        style={styles.input}
        placeholder="Escreva algo..."
        value={newPost}
        onChangeText={setNewPost}
      />
      <Button title="Postar" onPress={handleAddPost} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  post: { marginBottom: 12, padding: 8, backgroundColor: "#f5f5f5", borderRadius: 8 },
  user: { fontWeight: "bold", marginBottom: 4 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 8, marginTop: 10 },
  image: { width: "100%", height: 150, borderRadius: 8, marginTop: 8 }
});
