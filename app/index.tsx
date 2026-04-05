import { View, Text, StyleSheet, Image, TouchableOpacity, Animated, Dimensions } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useRef, useEffect } from 'react'
import { Link } from 'expo-router'

const { height } = Dimensions.get('window')

export default function Index() {

  // Animation values
  const curveAnim = useRef(new Animated.Value(-200)).current
  const logoScale = useRef(new Animated.Value(0.6)).current
  const logoOpacity = useRef(new Animated.Value(0)).current
  const textAnim = useRef(new Animated.Value(30)).current
  const textOpacity = useRef(new Animated.Value(0)).current

  // Button starts BELOW screen
  const buttonAnim = useRef(new Animated.Value(height)).current

  useEffect(() => {
    Animated.sequence([
      // Curve
      Animated.timing(curveAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),

      // Logo
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),

      // Text
      Animated.parallel([
        Animated.timing(textAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),

      // Button slides UP from bottom of screen
      Animated.spring(buttonAnim, {
        toValue: 0,
        friction: 8,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  return (
    <LinearGradient
      colors={['#243c18ff', '#0e3f13ff']}
      style={styles.container}
    >

      {/* Curve */}
      <Animated.View
        style={[
          styles.curve,
          { transform: [{ translateY: curveAnim }] }
        ]}
      />

      {/* Logo */}
      <View style={styles.top}>
        <Animated.Image
          source={require('../assets/images/icon.png')}
          resizeMode="contain"
          style={[
            styles.logo,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        />
      </View>

      {/* Text */}
      <View style={styles.middle}>
        <Animated.View
          style={{
            opacity: textOpacity,
            transform: [{ translateY: textAnim }],
            alignItems: 'center',
          }}
        >
          <Text style={styles.title}>Welcome to MusRide</Text>
          <Text style={styles.subtitle}>
            Fast, safe and affordable rides around campus.
          </Text>
        </Animated.View>
      </View>

        {/* Button */}
      <View style={styles.bottom}>
        <Animated.View
          style={{
            transform: [{ translateY: buttonAnim }],
          }}
        >
          <TouchableOpacity style={styles.button} activeOpacity={0.85}>
            <Link href="/(Auths)/login">
            <Text style={styles.buttonText}>Get Started Now</Text>
            </Link>
            
          </TouchableOpacity>
        </Animated.View>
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
    backgroundColor: '#fb923c',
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
    overflow: 'hidden',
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
    backgroundColor: '#fb923c',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 32,
    elevation: 4,
  },

  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
})
