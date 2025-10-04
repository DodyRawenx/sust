import * as React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

import Alertas from '../components/Alertas';
import ButtonsRow from '../components/ButtonsRow';
import Carrossel from '../components/Carrossel';
import GardenCard from '../components/GardenCard';
import GardenModal from '../components/GardenModal';
import Header from '../components/Header';
import Instr from '../components/Instr';
import MonitorCard from '../components/MonitorCard';
import NotificationsModal from '../components/NotificationsModal';



import Defesa from '../components/Defesa';

export default function HomeScreen() {
  const [notifVisible, setNotifVisible] = React.useState(false);
  const [gardenVisible, setGardenVisible] = React.useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <Header onNotifPress={() => setNotifVisible(true)} />

      <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
        <View style={styles.groupBackground}>
          <MonitorCard />

          
          
          
          <GardenCard onPress={() => setGardenVisible(true)} />
        </View>

        <View style={styles.cima}></View>

        <ButtonsRow />

        <View style={styles.mapContainer}>
          <Carrossel />
        </View>

        <Alertas></Alertas>
        <Defesa></Defesa>
        <Instr></Instr>
      </ScrollView>

      <NotificationsModal
        visible={notifVisible}
        onClose={() => setNotifVisible(false)}
      />
      <GardenModal
        visible={gardenVisible}
        onClose={() => setGardenVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f3ef' },
  groupBackground: {
    backgroundColor: '#d9e4dd',
    borderEndEndRadius: 90,
    paddingVertical: 50,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
    position: 'relative',
  },
  cima: {
    backgroundColor: 'rgba(255, 255, 255, 0.0)',
    top: 40,
    left: 20,
    right: 20,
    height: 350,
    borderRadius: 40,
    position: 'absolute',
    borderWidth: 1.2,
    borderColor: '#015426',
    pointerEvents: 'none',
  },
  mapContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    maxHeight: 200,
    width: 300,
    marginTop: 20,
    borderRadius: 20,
    overflow: 'hidden',
    height: 300,
    borderWidth: 1.2,
    borderColor: '#01542629',
    marginBottom: 50,
  },
});
