import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MonitorCard() {
  return (
    <View style={styles.monitorCard}>
      <View style={styles.monitorLeft}>
        <Text style={styles.monitorTitle}>Monitoramento digital</Text>
        <View style={styles.statsRow}>
          <View>
            <Text style={styles.statLabel}>Chuva</Text>
            <Text style={styles.statValue}>0%</Text>
          </View>
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.statLabel}>Umidade</Text>
            <Text style={styles.statValue}>74%</Text>
          </View>
          <View style={{ marginLeft: 9 }}>
            <Text style={styles.statLabel}>Vento</Text>
            <Text style={styles.statValue}>21km/h</Text>
          </View>
        </View>
      </View>
      <View style={styles.monitorRight}>
        <Text style={styles.tempBig}>27°C</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  monitorCard: {
    marginTop: 9,
    marginHorizontal: 30,
    
    backgroundColor: '#718f80',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  monitorLeft: { flex: 1 },
  monitorTitle: { color: '#e9f0ea', fontSize: 22, marginBottom: 10 },
  statsRow: { flexDirection: 'row' },
  statLabel: { color: '#ecf3ea', fontSize: 16},
  statValue: { color: '#f7fbf7', fontSize: 18, fontWeight: '600' },
  monitorRight: { width: 120, alignItems: 'center' },
  tempBig: { fontSize: 46, color: '#f6f6e9', fontWeight: '700' },
});
