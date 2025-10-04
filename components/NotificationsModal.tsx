import React from 'react';
import { Modal, View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

interface NotificationsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function NotificationsModal({ visible, onClose }: NotificationsModalProps) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Notificações</Text>
          <ScrollView>
            <Text style={styles.modalItem}>• Sensor de umidade alcançou 74%.</Text>
            <Text style={styles.modalItem}>• Nova foto enviada para o mural.</Text>
            <Text style={styles.modalItem}>• Lembrete: regar amanhã às 7:00.</Text>
          </ScrollView>

          <TouchableOpacity onPress={onClose} style={[styles.modalClose, { marginTop: 8 }]}>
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
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  modalItem: { fontSize: 16, marginVertical: 6, color: '#333' },
  modalClose: { marginTop: 12, padding: 12, alignSelf: 'center' },
  modalCloseText: { color: '#336b4a', fontWeight: '700' },
});
