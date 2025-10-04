import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Linking } from "react-native";

export default function Sobre() {
  const devs = [
    { id: 1, name: "Daniel", image: require("../assets/images/bolso.jpg") },
    { id: 2, name: "Camilo", image: require("../assets/images/bolso.jpg") },
    { id: 3, name: "Maria", image: require("../assets/images/bolso.jpg") },
    { id: 4, name: "João", image: require("../assets/images/bolso.jpg") },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌱 SustentApp</Text>
      <Text style={styles.version}>Versão 1.0.0</Text>

      <Text style={styles.section}>
        O SustentApp é um aplicativo voltado para o monitoramento de jardins
        comunitários. Com ele, você pode acompanhar a umidade do solo,
        temperatura, e outras informações úteis para manter seu jardim saudável.
      </Text>

      <Text style={styles.subtitle}>👨‍💻 Desenvolvido por</Text>

      <View style={styles.devsContainer}>
        {devs.map((dev) => (
          <View key={dev.id} style={styles.devCard}>
            <Image source={dev.image} style={styles.avatar} />
            <Text style={styles.devName}>{dev.name}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.subtitle}>📬 Contato</Text>
      <TouchableOpacity onPress={() => Linking.openURL("mailto:contato@sustentapp.com")}>
        <Text style={styles.link}>contato@sustentapp.com</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>© 2025 SustentApp. Todos os direitos reservados.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f3f3ef",
    marginTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },
  version: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  subtitle: {
    
    justifyContent: "space-around",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 15,
  },
  section: {
    fontSize: 16,
    marginTop: 8,
    color: "#333",
  },
  devsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  devCard: {
    alignItems: "center",
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35, // deixa redondo
    marginBottom: 6,
    borderWidth: 2,
    borderColor: "#2e7d32",
  },
  devName: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
   link: {
    justifyContent: "space-around",
    textAlign: "center",
    fontSize: 16,
    marginTop: 8,
    color: "#2e7d32",
    textDecorationLine: "underline",
},
  footer: {
    marginTop: 40,
    fontSize: 14,
    textAlign: "center",
    color: "#999",
  },
});
