import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
} from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: 'home' | 'profile' | 'assets') => void;
  onLogout: () => void;
};

const EmployeeSidebar: React.FC<Props> = ({
  visible,
  onClose,
  onNavigate,
  onLogout,
}) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableOpacity style={styles.overlay} onPress={onClose} />

      <View style={styles.sidebar}>
        <Text style={styles.header}>Employee Menu</Text>

        {/* Home */}
        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onNavigate('home')}
        >
          <Image
            source={require('../../assets/sidebar/home.png')}
            style={styles.icon}
          />
          <Text style={styles.itemText}>Home</Text>
        </TouchableOpacity>

        {/* Assets */}
        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onNavigate('assets')}
        >
          <Image
            source={require('../../assets/sidebar/assets.png')}
            style={styles.icon}
          />
          <Text style={styles.itemText}>My Assets</Text>
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onNavigate('profile')}
        >
          <Image
            source={require('../../assets/Navbar/user.png')}
            style={styles.icon}
          />
          <Text style={styles.itemText}>My Profile</Text>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity style={styles.itemRow} onPress={onLogout}>
          <Text style={[styles.itemText, styles.logout]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default EmployeeSidebar;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },

  sidebar: {
    width: 260,
    backgroundColor: '#fff',
    padding: 20,
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },

  header: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 24,
  },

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

  itemText: {
    fontSize: 16,
    color: '#222',
  },

  logout: {
    color: 'red',
    fontWeight: '600',
  },
});
