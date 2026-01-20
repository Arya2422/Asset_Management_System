import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import api from '../../api/api';
import { saveToken } from '../../utils/authStorage';



const LoginForm = ({ onSwitch, onLoginSuccess }: any) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');



const handleLogin = async () => {
  setMessage('');
  setLoading(true);

  try {
    const res = await api.post('/auth/login', {
      username,
      password,
    });

    const token = res.data?.data?.token;

    if (token) {
      await saveToken(token);
      setMessageType('success');
      setMessage('Login successful');

      setTimeout(() => {
        onLoginSuccess();
      }, 800);
    }
  } catch (error: any) {
    setMessageType('error');
    setMessage(
      error?.response?.data?.message || 'Invalid username or password'
    );
  } finally {
    setLoading(false);
  }
};



  return (
    <View>
      <Text style={styles.title}>Login</Text>

      {message ? (
        <View
          style={[
            styles.messageBox,
            messageType === 'success'
              ? styles.successBox
              : styles.errorBox,
          ]}
        >
          <Text 
          style={styles.messageText}>
          {message}
          </Text>
        </View>
      ) : null}

      <TextInput 
      style={styles.input}  
      placeholderTextColor='#000' 
      placeholder="Username" 
      value={username} 
      onChangeText={setUsername} />
      
      <TextInput 
      style={styles.input}  
      placeholderTextColor='#000' 
      placeholder="Password" 
      secureTextEntry value={password} 
      onChangeText={setPassword} />

    <TouchableOpacity
  style={[styles.button, loading && { opacity: 0.7 }]}
  onPress={handleLogin}
  disabled={loading}
>
  <Text 
  style={styles.buttonText}>

    {loading ? 'Logging in...' : 'Login'}

  </Text>

</TouchableOpacity>

      <TouchableOpacity 
      onPress={onSwitch}>

        <Text 
        style={styles.switchText}>
          Don’t have an account? Sign up
          </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginForm;

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1E88E5',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    marginBottom: 14,
    color: '#000',
    backgroundColor: '#fafafa',
  },

  button: {
    backgroundColor: '#1E88E5',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  switchText: {
    marginTop: 18,
    textAlign: 'center',
    color: '#1E88E5',
    fontSize: 14,
    fontWeight: '500',
  },
    messageBox: {
  padding: 12,
  borderRadius: 8,
  marginBottom: 14,
},

successBox: {
  backgroundColor: '#E8F5E9',
  borderColor: '#4CAF50',
  borderWidth: 1,
},

errorBox: {
  backgroundColor: '#FDECEA',
  borderColor: '#E53935',
  borderWidth: 1,
},

messageText: {
  fontSize: 14,
  fontWeight: '500',
  textAlign: 'center',
},
});
