import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import api from '../../api/api';

const RegisterForm = ({ onSwitch, onRegisterSuccess }: any) => {
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  const handleRegister = async () => {
    setMessage('');

    if (password !== confirmPassword) {
      setMessageType('error');
      setMessage('Passwords do not match');
      return;
    }

    try {
      await api.post('/users', {
        username,
        firstName,
        lastName,
        email,
        password,
        role: 'EMPLOYEE',
      });

      setMessageType('success');
      setMessage('Registration successful. Please login.');

      setTimeout(() => {
        onRegisterSuccess();
      }, 1200);
    } catch (error: any) {
      setMessageType('error');
      setMessage(
        error?.response?.data?.message || 'Registration failed'
      );
    }
  };

  return (
    <View>
      <Text style={styles.title}>Register</Text>

      {message ? (
        <View
          style={[
            styles.messageBox,
            messageType === 'success'
              ? styles.successBox
              : styles.errorBox,
          ]}
        >
          <Text style={styles.messageText}>{message}</Text>
        </View>
      ) : null}

      <TextInput 
      style={styles.input} 
      placeholderTextColor='#000'
      placeholder="Username" 
      value={username} 
      onChangeText={setUsername} 
      />

      <TextInput 
      style={styles.input} 
      placeholderTextColor='#000'
      placeholder="First Name" 
      value={firstName} 
      onChangeText={setFirstName} 
        />

      <TextInput 
      style={styles.input} 
      placeholderTextColor='#000' 
      placeholder="Last Name" 
      value={lastName} 
      onChangeText={setLastName} 
      />

      <TextInput 
      style={styles.input} 
      placeholderTextColor='#000' 
      placeholder="Email" 
      value={email} 
      onChangeText={setEmail} 
      />

      <TextInput 
      style={styles.input} 
      placeholderTextColor='#000' 
      placeholder="Password" 
      secureTextEntry value={password} 
      onChangeText={setPassword} 
      />

      <TextInput 
      style={styles.input} 
      placeholderTextColor='#000' 
      placeholder="Confirm Password" 
      secureTextEntry 
      value={confirmPassword} 
      onChangeText={setConfirmPassword} 
      />

      <TouchableOpacity 
      style={styles.button} 
      onPress={handleRegister}>

      <Text 
      style={styles.buttonText}>
      Sign Up
      </Text>
    
      </TouchableOpacity>

      <TouchableOpacity 
      onPress={onSwitch}>
        
        <Text 
        style={styles.switchText}>
        Already have an account? Login
          </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterForm;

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
    marginBottom: 12,
    color: '#000',
    backgroundColor: '#fafafa',
  },

  button: {
    backgroundColor: '#1E88E5',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 14,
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
