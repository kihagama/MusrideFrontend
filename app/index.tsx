import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'

export default function Index() {
  return (
    <LinearGradient
      colors={['#243c18ff', '#0e3f13ff']}
      style={styles.container}
    >
      {/* Decorative Curve */}
      <View style={styles.curve} />

      {/* TOP SECTION (Logo) */}
      <View style={styles.top}>
        <Image
          source={require('../assets/images/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* MIDDLE SECTION (Texts) */}
      <View style={styles.middle}>
        <Text style={styles.title}>Welcome to MusRide</Text>
        <Text style={styles.subtitle}>
          Fast, safe and affordable rides around campus.
        </Text>
      </View>

      {/* BOTTOM SECTION (Button) */}
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Started Now</Text>
        </TouchableOpacity>
      </View>

    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  curve: {
    position: 'absolute',
    top: -120,
    width: '140%',
    height: 300,
    backgroundColor: '#F4A261',
    borderBottomLeftRadius: 300,
    borderBottomRightRadius: 300,
    left: '-18%',
  },

  top: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  middle: {
    flex: 2,
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  bottom: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },

  logo: {
    width: 130,
    height: 130,
    borderRadius: 70,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#E0E0E0',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 24,
  },

  button: {
    backgroundColor: '#A5D6A7',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 32,
    elevation: 4,
    
  },

  buttonText: {
    color: '#535e1bff',
    fontSize: 17,
    fontWeight: '600',
  },
})
