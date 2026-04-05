import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native'
import { useAuth } from "../../components/AuthContext";
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import React, { useState } from 'react'

const Register = () => {
  const { register } = useAuth();
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = () => {
 register(email, phone, username, password);
  router.push("/login");
    console.log('REGISTER DATA', {
      email,
      phone,
      username,
      password,
    })
  }

  return (
    <LinearGradient
      colors={['#243c18ff', '#0e3f13ff']}
      style={styles.container}
    >
      {/* Curve */}
      <View style={styles.curve} />

      <View style={styles.content}>
        <Text style={styles.title}>Create Account</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#888"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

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

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        {/* Link to Login */}
        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text style={styles.linkText}>
            Already have an account? <Text style={styles.link}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  )
}

export default Register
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
    marginTop: 120,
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