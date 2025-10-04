import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import GardenCommunity from "../components/GardenCommunity";

const HEADER_HEIGHT = 250;
const { width } = Dimensions.get("window");

export default function Jardim() {
  return (
    <View style={{ flex: 1 }}>
      {/* Imagem de fundo fixa */}
      <Image
        source={require('../assets/images/sim.jpg')}
        style={styles.headerImage}
      />

      {/* Conteúdo com fundo + degradê no topo */}
      <ScrollView contentContainerStyle={{ paddingTop: HEADER_HEIGHT }}>
        <View style={styles.content}>
          {/* Degradê no topo do conteúdo */}
          <LinearGradient
            colors={["rgba(0,0,0,0.5)", "#ffffff"]} // começa escuro e vai até a cor do conteúdo
            style={styles.gradientOverlay}
          />

          <Text style={styles.text}>🌱 Bem-vindo ao Jardim</Text>
          <Text style={styles.text}>
            Aqui você vai ver os sensores, status do solo, etc.
          </Text>
          <Text style={styles.text}>
            Continue rolando para mais informações...
          </Text>
          <Text style={styles.text}>
            tmsdnkwfjdnwekjnkej          </Text>
            
          <GardenCommunity gardenId="meuJardimTeste" />
        </View>

          


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    position: "absolute",
    top: 0,
    width: width,
    height: HEADER_HEIGHT,
  },
  content: {
    flex: 1,
    backgroundColor: "#fff", // fundo sólido
    minHeight: 1200, // só pra ter bastante scroll
    padding: 20,
  },
  gradientOverlay: {
    position: "absolute",
    top: -HEADER_HEIGHT, // fica grudado antes do conteúdo
    width: width,
    height: HEADER_HEIGHT,
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
  },
});
