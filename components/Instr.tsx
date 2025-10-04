import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function OrientacoesButton() {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push("/orientacoes")} // página com orientações detalhadas
    >
      <Text style={styles.title}>📘 Orientações</Text>
      <Text style={styles.subtitle}>
        Clique aqui para saber o que fazer em caso de risco e entender por que é importante.
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d1d1d195", // tom levemente mais escuro que o fundo
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#015426",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
  },
});
