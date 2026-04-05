import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native'
import React from 'react'

import {router} from 'expo-router'
import defualtPic from "../../assets/images/defaultProfile.jpeg"
const Profile = () => {
  return (
    <View className="flex-1 bg-green-800">

      {/* Curved Header */}
      <View className="absolute -top-[120px] w-[140%] h-[300px] bg-orange-400 rounded-bl-[300px] rounded-br-[300px] -left-[18%] items-center justify-end pb-6">

        {/* Profile Image Placeholder */}
        <View className=" absolute top-[140px] w-[150px] h-36 rounded-full bg-white items-center justify-center shadow-lg mt-10">
          <Image width={100} height={100}
  source={defualtPic}
  className="w-28 h-28 rounded-full"
/>
        </View>

      </View>

      {/* Scrollable Content */}
      <ScrollView
        className="flex-1 mt-[200px] px-6"
        showsVerticalScrollIndicator={false}
      >

        {/* Change Profile Picture */}
        <TouchableOpacity className="bg-orange-400 p-4 rounded-xl mb-8 mt-10 items-center">
          <Text className="text-white font-semibold">
            Change Profile Picture
          </Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity className="bg-red-500 p-4 rounded-xl items-center" onPress={() => router.push('/')}>
          <Text className="text-white font-semibold">
            Logout
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </View>
  )
}

export default Profile

const styles = StyleSheet.create({})