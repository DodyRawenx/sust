import React from 'react';
import { Modal, View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

interface GardenModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function GardenModal({ visible, onClose }: GardenModalProps) {
  return (
    <Modal visible={visible} animationType="fade" onRequestClose={onClose} transparent>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, { width: '92%', maxHeight: '86%' }]}>
          <Text style={styles.gardenModalTitle}>Jardim comunitário</Text>
          <ScrollView>
            <Text style={styles.modalItem}>
              Informações do jardim: localização, responsáveis, plantas e histórico de manutenção. Aqui também podemos ter fotos e um feed com atualizações menores.
            </Text>
            <Text style={styles.modalItem}>• Sensor de solo: 50%</Text>
            <Text style={styles.modalItem}>• Última rega: 2 dias atrás</Text>
            <Text style={styles.modalItem}>• Próximo evento: mutirão no sábado</Text>
          </ScrollView>

          <TouchableOpacity onPress={onClose} style={styles.modalClose}>
            <Text style={styles.modalCloseText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { width: '90%', backgroundColor: '#fff', borderRadius: 16, padding: 14, maxHeight: 480 },
  gardenModalTitle: { fontSize: 22, fontWeight: '800', color: '#173a2e', marginBottom: 8 },
  modalItem: { fontSize: 16, marginVertical: 6, color: '#333' },
  modalClose: { marginTop: 12, padding: 12, alignSelf: 'center' },
  modalCloseText: { color: '#336b4a', fontWeight: '700' },
});
