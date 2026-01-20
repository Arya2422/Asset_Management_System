import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  // TouchableOpacity,
  // Text,
} from 'react-native';
import LoginForm from '../components/forms/Login';
import RegisterForm from '../components/forms/Register';

type AuthScreenProps = {
  onAuthSuccess: () => void;
  onBackToHome: () => void;
};

const AuthScreen: React.FC<AuthScreenProps> = ({
  onAuthSuccess,
  // onBackToHome,
}) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* <TouchableOpacity
        style={styles.backButton}
        onPress={onBackToHome}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity> */}

      <View style={styles.card}>
        {isLogin ? (
          <LoginForm
            onSwitch={() => setIsLogin(false)}
            onLoginSuccess={onAuthSuccess}
          />
        ) : (
          <RegisterForm
            onSwitch={() => setIsLogin(true)}
            onRegisterSuccess={onAuthSuccess}
          />
        )}
      </View>
    </KeyboardAvoidingView>
  );
};


export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E88E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: 20,
    zIndex: 10,
  },
  backText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  card: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    elevation: 6,
  },
});
