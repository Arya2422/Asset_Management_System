import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Image } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: 'dashboard' | 'users' | 'createAsset' | 'manageAssets') => void;
  onLogout: () => void;
};

const AdminSidebar: React.FC<Props> = ({
  visible,
  onClose,
  onNavigate,
  onLogout,
}) => {
  return (
    <Modal visible={visible} transparent animationType="slide">

      <TouchableOpacity style={styles.overlay} onPress={onClose} />
      <View style={styles.sidebar}>

        <Text
          style={[
            styles.header,
            {
              marginBottom: 20
            }]}>
          Admin Panel
        </Text>

        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onNavigate('dashboard')}
        >
          <Image
            source={require('../../assets/sidebar/dashboard.png')}
            style={styles.icon}
          />
          <Text style={styles.itemText}>Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onNavigate('createAsset')}
        >
          <Image
            source={require('../../assets/sidebar/create.png')}
            style={styles.icon}
          />
          <Text style={styles.itemText}>Create Assets</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onNavigate('manageAssets')}
        >
          <Image
            source={require('../../assets/sidebar/assets.png')}
            style={styles.icon}
          />
          <Text style={styles.itemText}>Manage Assets</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemRow}
          onPress={onLogout}>

          <Image
            source={require('../../assets/sidebar/logout.png')}
            style={styles.icon}
          />
          <Text style={[styles.item, { color: 'red' }]}> Logout</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default AdminSidebar;

const styles = StyleSheet.create({
  itemText: {
    fontSize: 16,
    color: '#0d0c0c',
  },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sidebar: {
    width: 280,
    backgroundColor: '#fff',
    padding: 20,
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  header: { fontSize: 22, fontWeight: '700', color: '#0d0c0c' },
  item: { fontSize: 16, marginVertical: 14, color: '#1a1919' },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },

  icon: {
    width: 22,
    height: 22,
    marginRight: 14,
    resizeMode: 'contain',
  },
});
