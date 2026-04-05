import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { useAuth } from '@/components/AuthContext'

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    const handleLogin = () => {
  login(username, password);
  router.push("/(Tabs)/home");
};
    console.log('LOGIN DATA', { username, password })
    router.push('/(Tabs)/home')
  }

  return (
    <LinearGradient
      colors={['#243c18ff', '#0e3f13ff']}
      style={styles.container}
    >
      {/* Curve */}
      <View style={styles.curve} />

      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back</Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Link to Register */}
        <TouchableOpacity onPress={() => router.push('/register')}>
          <Text style={styles.linkText}>
            Don’t have an account? <Text style={styles.link}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  curve: {
    position: 'absolute',
    top: -120,
    width: '140%',
    height: 300,
    backgroundColor: '#fb923c',
    borderBottomLeftRadius: 300,
    borderBottomRightRadius: 300,
    left: '-18%',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 15,
    marginBottom: 16,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#fb923c',
    paddingVertical: 16,
    borderRadius: 32,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },

  linkText: {
    color: '#E0E0E0',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 15,
  },

  link: {
    color: '#fb923c',
    fontWeight: '600',
  },
})
