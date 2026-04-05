import { View, Text } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Stack } from 'expo-router'
import { AuthProvider } from '../components/AuthContext'
import "../global.css"

export default function _layout() {
  return (
    
        <AuthProvider>
    <StatusBar style="light" backgroundColor='black'/>
    <Stack screenOptions={{headerShown:false}}>
      
      <Stack.Screen name="index" options={{headerShown:false}} />
      <Stack.Screen name="(Auths)" />
      <Stack.Screen name='(Tabs)'/>
    </Stack>
    </AuthProvider>
  )
}