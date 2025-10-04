
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRouter } from "expo-router";
import * as React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { RootStackParamList } from '../frontend/app/app'; // aponta para o app.tsx raiz

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Botao() {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push("/config")}
       
    >
      <Text style={{ fontSize: 27 }}>⚙️</Text>
    </TouchableOpacity>
  );
}
