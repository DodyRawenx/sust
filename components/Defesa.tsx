import React from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";

export default function ContatoDefesaCivil() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Defesa Civil</Text>

      <TouchableOpacity style={styles.row} onPress={() => Linking.openURL("tel:+551112345678")}>
        <Text style={styles.icon}>📞</Text>
        <View style={styles.separator} />
        <Text style={styles.text}>Telefone: (11) 1234-5678</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.row} onPress={() => Linking.openURL("mailto:defesacivil@exemplo.com")}>
        <Text style={styles.icon}>✉️</Text>
        <View style={styles.separator} />
        <Text style={styles.text}>E-mail: defesacivil@exemplo.com</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text style={styles.icon}>🏢</Text>
        <View style={styles.separator} />
        <Text style={styles.text}>Endereço: Rua Exemplo, 123 - Centro</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    backgroundColor: "#d1d1d195",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 15,
    width:"83%"
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#015426",
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  icon: {
    fontSize: 22,
    width: 30, // largura fixa para alinhamento
  },
  separator: {
    width: 1,
    height: "100%",
    backgroundColor: "#999",
    marginHorizontal: 8,
  },
  text: {
    fontSize: 16,
    color: "#333",
    flexShrink: 1,
  },
});
