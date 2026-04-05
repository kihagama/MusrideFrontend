import { Tabs } from 'expo-router'
import { Platform } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { StatusBar } from 'expo-status-bar'

export default function Layout() {

  

  return (
    <>
    <StatusBar style="light" backgroundColor='black'/>
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "orange",
        tabBarInactiveTintColor: "green",
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 5
        },
        tabBarStyle: {
          backgroundColor: "black",
          height: Platform.OS === "ios" ? 90 : 120,
          paddingBottom: Platform.OS === "ios" ? 15 : 5,
          marginTop: 0,
        }
      }}
    >

      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size,focused }) => (
            <Ionicons name={focused ? "home-sharp" : "home-outline"} size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="book"
        options={{
          title: "Order",
          tabBarIcon: ({ color, size ,focused }) => (
            <Ionicons name={focused ? "bicycle-sharp" : "bicycle-outline"} size={size} color={color}  />
          ),
        }}
      />

      <Tabs.Screen
        name="share"
        options={{
          title: "Share",
          tabBarIcon: ({ color, size,focused }) => (
            <Ionicons name={focused ? "share-social-sharp" : "share-social-outline"} size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size,focused }) => (
            <Ionicons name={focused ? "person-sharp" : "person-outline"} size={size} color={color} />
          ),
        }}
      />

    </Tabs>
    </>
  )
}