import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from "react-native";

// Ativa animações no Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function AlertInfo() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const items = [
    {
      title: "🔔 O que são os alertas?",
      content:
        "Os alertas servem para informar situações de risco, como alagamentos, permitindo que as pessoas se preparem.",
    },
    {
      title: "⏰ Quando são emitidos?",
      content:
        "Eles são emitidos quando há risco iminente detectado pelos sensores ou órgãos responsáveis.",
    },
    {
      title: "✅ O que fazer ao receber?",
      content:
        "Siga as recomendações de segurança, evite áreas de risco e busque abrigo seguro caso necessário.",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚠️ Sobre os Alertas</Text>

      {items.map((item, index) => (
        <View key={index} style={styles.itemWrapper}>
          {/* Botão inteiro clicável */}
          <TouchableOpacity onPress={() => toggleExpand(index)} style={styles.itemButton}>
            <Text style={styles.itemTitle}>{item.title}</Text>
          </TouchableOpacity>

          {/* Conteúdo expandido */}
          {expandedIndex === index && (
            <View style={styles.itemContent}>
              <Text style={styles.contentText}>{item.content}</Text>
            </View>
          )}

          {/* Linha separadora (menos no último) */}
          {index < items.length - 1 && <View style={styles.separator} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#d1d1d195", 
    padding: 16,
    borderRadius: 16,
    marginVertical: 20,
    width: "85%",
    alignSelf: "center",
    paddingBottom:30,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#610000df",
    textAlign: "center",
  },
  itemWrapper: {
    marginBottom: 10,
  },
  itemButton: {
    paddingVertical: 14,
    width: "100%",
    backgroundColor: "#ffffffaa", 
    
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#540101",
    textAlign: "center",
  },
  itemContent: {
    marginTop: 8,
    paddingHorizontal: 6,
  },
  contentText: {
    fontSize: 14,
    color: "#353333",
    lineHeight: 20,
    textAlign: "center",
  },
  separator: {
    marginTop: 10,
    height: 1,
    backgroundColor: "#ccc",
    width: "100%",
  },
});
