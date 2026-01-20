import { useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native"

const SuccessModal = () => {
      const [successModal, setSuccessModal] = useState(false);
    
  return (

    
      <Modal transparent visible={successModal} animationType="fade">
            <View style={styles.modalOverlay}>
              <View style={styles.modalCard}>
                <Text style={styles.modalTitle}>🎉 Success</Text>
                <Text style={styles.modalText}>Asset created successfully</Text>
    
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => setSuccessModal(false)}
                >
                  <Text style={styles.primaryButtonText}>OK</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
  )
}

export default SuccessModal;

const styles = StyleSheet.create({
      modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    backgroundColor: "#fff",
    width: "80%",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
    primaryButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
    primaryButtonText: { color: "#fff", fontWeight: "600" },
  modalTitle: { fontSize: 22, fontWeight: "700" },
  modalText: { marginVertical: 12 },
}
);
