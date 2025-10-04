import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";



const { width } = Dimensions.get("window");

type OrientacaoItem = {
  title: string;
  description: string;
  image: any;
};

const orientacoes: OrientacaoItem[] = [
  {
    title: "Desligue o disjuntor de energia",
    description:
      "A água pode causar curto-circuito, desligar o disjuntor previne acidentes elétricos.",
    image: require("../assets/images/bolso.jpg"),
  },
  {
    title: "Afaste móveis e eletrônicos",
    description:
      "Evita danos e perda de equipamentos em caso de enchente.",
    image: require("../assets/images/bolso.jpg"),
  },
  {
    title: "Armazene alimentos e água",
    description:
      "Garantir suprimentos caso haja interrupção no abastecimento.",
    image: require("../assets/images/bolso.jpg"),
  },
  {
    title: "Mantenha documentos importantes seguros",
    description:
      "Protege papéis essenciais como RG, CPF e documentos financeiros.",
    image: require("../assets/images/bolso.jpg"),
  },
  {
    title: "Evacue áreas de risco",
    description:
      "Se houver alerta de alagamento, mova-se para áreas mais altas e seguras.",
    image: require("../assets/images/bolso.jpg"),
  },
];

export default function OrientacoesPage() {
  return (
    <View style={styles.container}>
        
      <Image
            source={require("../assets/images/bolso.jpg")}
            style={styles.headerImage}
            />

            {/* Blur sobre a imagem */}
            <BlurView intensity={60} style={styles.blurOverlay} />

            {/* Degradê branco do topo para transparente */}
            <LinearGradient
            colors={['#ffffff', 'transparent']}
            style={styles.gradientOverlay}
/>



      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Título */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>📘 Orientações de Segurança</Text>
        </View>

        {/* Cards de orientações */}
        {orientacoes.map((item, index) => (
          <View key={index} style={styles.card}>
            {/* Texto à esquerda */}
            <View style={styles.cardTextContainer}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>

            {/* Imagem à direita, grudada */}
            <Image source={item.image} style={styles.cardImageRight} resizeMode="cover" />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // Imagem de cabeçalho
  headerImage: {
    width: width,
    height: 250,
    position: "absolute",
    top: 0,
    left: 0,
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
  },

  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 180, // deixa espaço para o header
    paddingBottom: 30,
  },

  titleContainer: {
    marginBottom: 20,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 10,
    borderRadius: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#015426",
    textAlign: "center",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#d1d1d195",
    borderRadius: 16,
    marginBottom: 15,
    padding: 12,
    alignItems: "center",
    justifyContent: "space-between", // garante que a imagem fique na extremidade direita
  },
  cardTextContainer: {
    flex: 1, // ocupa o espaço restante
    paddingRight: 8, // espaço mínimo entre texto e imagem
  },
  cardImageRight: {
    width: "33%",
    height: 100,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#015426",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
  gradientOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  width: width,
  height: 150, // altura do degradê, ajusta como quiser
}

});
