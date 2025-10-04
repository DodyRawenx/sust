import React from "react";
import { StyleSheet, View, Dimensions } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";

export default function GardenMap() {
  // Região inicial do mapa: ETE Cícero Dias, Boa Viagem, Recife
  const initialRegion: Region = {
    latitude: -8.1305,    // Latitude aproximada
    longitude: -34.8990,  // Longitude aproximada
    latitudeDelta: 0.005,  // zoom mais próximo
    longitudeDelta: 0.005,
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={initialRegion}>
        <Marker
          coordinate={{ latitude: -8.1305, longitude: -34.8990 }}
          title="ETE Cícero Dias"
          description="Escola Técnica Estadual - Boa Viagem, Recife"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: Dimensions.get("window").width,
    height: 400, // altura ajustada para caber na tela
  },
});
