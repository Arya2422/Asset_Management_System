import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  Animated,
} from 'react-native';

type NavbarProps = {
  title: string;
  onMenuPress: () => void;
  isLoggedIn?: boolean;
  onProfilePress?: () => void;
};

const Navbar: React.FC<NavbarProps> = ({
  title,
  onMenuPress,
  isLoggedIn,
  onProfilePress,
}) => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (dropdownVisible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [dropdownVisible]);

  return (
    <View style={styles.container}>
      {/* Menu */}
      <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
        <Image
          source={require('../assets/Navbar/app.png')}
          style={styles.menuIcon}
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>{title}</Text>

      {/* User */}
      {isLoggedIn && (
        <TouchableOpacity
          onPress={() => setDropdownVisible(true)}
          style={styles.userButton}
        >
          <Image
            source={require('../assets/Navbar/user.png')}
            style={styles.userIcon}
          />
        </TouchableOpacity>
      )}

      {/* Dropdown */}
      <Modal transparent visible={dropdownVisible} animationType="none">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setDropdownVisible(false)}
        />

        <Animated.View
          style={[
            styles.dropdown,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-10, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => {
              setDropdownVisible(false);
              onProfilePress?.();
            }}
          >
            <Text style={styles.dropdownText}>👤 My Profile</Text>
          </TouchableOpacity>
        </Animated.View>
      </Modal>
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  container: {
    height: 56,
    backgroundColor: '#1E88E5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    elevation: 4,
    zIndex: 10,
  },
  menuButton: { padding: 4 },
  menuIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  userButton: { padding: 4 },
  userIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  overlay: {
    flex: 1,
  },
  dropdown: {
    position: 'absolute',
    top: 56,
    right: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 6,
    paddingVertical: 8,
    width: 160,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
