import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useRouter } from "expo-router";
import { Button } from "react-native";
import SobreButton from './BotaoSobre';
import ConfigButton from './Botao';


export default function ButtonsRow() {
  // array de botões: pode ser emoji ou componentes React
  const buttons = [
    <Text style={styles.circleIcon}>🌱</Text>,
    <Text style={styles.circleIcon}>i</Text>,
    <SobreButton />,      // seu componente pronto de "Sobre"
    <ConfigButton />,     // seu componente pronto de "Config"
  ];

  return (
    <View style={styles.buttonsRowContainer}>
      <View style={styles.buttonsRow}>
        {buttons.map((btn, i) => (
          <View key={i} style={styles.circleButton}>
            {btn}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonsRowContainer: { marginTop: 20, alignItems: 'center' },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', width: '80%' },
  circleButton: {
    width: 62,
    height: 62,
    borderRadius: 36,
    backgroundColor: '#a8c3ad',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  circleIcon: { fontSize: 26, color: '#0b3a2e', fontWeight: '700' },
});
