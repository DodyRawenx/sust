import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from "react-native";
import GardenMap from "./GardenMap";
import GardenCard from "./GardenCard";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const CAROUSEL_HEIGHT = 320;

export default function MapCarousel() {
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  const tabs = [
    {
      key: "map",
      content: <GardenMap />,
    },
    {
      key: "news",
      content: (
        <View style={styles.centered}>
          <View style={styles.cardWrapper}>
          
          <Text style={styles.tabText}>ℹ Informações técnicas</Text>
          </View>
        </View>
      ),
    },
    {
      key: "info",
      content: (
        <View style={styles.centered}>
          <Text style={styles.tabText}>ℹ️ Informações</Text>
        </View>
      ),
    },
  ];

  const goToIndex = (index: number) => {
    const newIndex = (index + tabs.length) % tabs.length;
    scrollRef.current?.scrollTo({ x: newIndex * width, animated: true });
    setCurrentIndex(newIndex);
  };

  const onScrollEnd = (e: any) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentIndex(newIndex);
  };

  return (
    <View style={[styles.container, { height: CAROUSEL_HEIGHT }]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        style={{ flex: 1 }}
      >
        {tabs.map((tab) => (
          <View key={tab.key} style={[styles.tab, { width: width, height: CAROUSEL_HEIGHT }]}>
            {tab.content}
          </View>
        ))}
      </ScrollView>

      {/* Botões */}
      <TouchableOpacity style={[styles.arrow, styles.leftArrow]} onPress={() => goToIndex(currentIndex - 1)}>
        <Text style={styles.arrowText}>◀</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.arrow, styles.rightArrow]} onPress={() => goToIndex(currentIndex + 1)}>
        <Text style={styles.arrowText}>▶</Text>
      </TouchableOpacity>

      {/* Bolinhas */}
      <View style={styles.indicators}>
        {tabs.map((_, i) => (
          <View key={i} style={[styles.indicator, { opacity: i === currentIndex ? 1 : 0.3 }]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#fff",
    alignSelf: "center",
  },
  tab: {
    
    backgroundColor: "#704242",
    width: "auto",
    justifyContent: "center",
    alignItems: "center",
    textAlign: 'center',
  },
  tabText: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    width: "100%",
    height: 100,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
  },
  cardWrapper: {
    width: "100%",

    alignItems: "center",
  },
  arrow: {
    width:40,
    position: "absolute",
    top: "50%",
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 12,

    borderRadius: 90,
    transform: [{ translateY: -20 }],
    zIndex: 10,
  },
  leftArrow: { left: 50 },
  rightArrow: { right: 55 },
  arrowText: { fontSize: 24, color: "#fff" },
  indicators: {
    position: "absolute",
    bottom: 15,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#036f0f57",
    marginHorizontal: 5,
  },
});
