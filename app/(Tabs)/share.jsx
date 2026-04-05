import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, Image, Platform 
} from 'react-native'
import React, { useState } from 'react'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import defualtPic from "../../assets/images/defaultProfile.jpeg"
const Share = () => {

  const [modalVisible,setModalVisible] = useState(false)
  const [profileModalVisible,setProfileModalVisible] = useState(false)
  const [searchText,setSearchText] = useState('')

  return (
    <View className="flex-1 bg-green-800 pt-6 items-center">

      {/* Curve */}
      <View className="absolute -top-[120px] w-[140%] h-[300px] bg-orange-400 rounded-bl-[300px] rounded-br-[300px] -left-[18%] justify-center items-center">

        {/* Circular + Button  */}
        <TouchableOpacity
          onPress={()=>setModalVisible(true)}
          className="w-24 h-24 bg-green-800 rounded-full justify-center items-center shadow-lg mt-[130px]"
        >
          <Text className="text-3xl font-bold text-orange-500">+</Text>
        </TouchableOpacity>

      </View>

      {/* Search Field with Button */}
      <View className="w-full mt-[200px] px-5 flex-row items-center z-10">
        <TextInput 
          placeholder="Search destination or location..." 
          className="bg-white flex-1 p-3 rounded-l-full"
          value={searchText}
          onChangeText={setSearchText}
        />
        <TouchableOpacity className="bg-orange-400 px-4 py-3 rounded-r-full">
          <Text className="text-white font-semibold">Search</Text>
        </TouchableOpacity>
      </View>

      {/* Posts Feed */}
      <KeyboardAwareScrollView
        className="w-full px-5 mb-5 mt-3"
        enableOnAndroid={true}
        extraScrollHeight={Platform.OS === 'ios' ? 100 : 120}
        keyboardShouldPersistTaps="handled"
      >
        {/* Example Post */}
        <View className="bg-white p-4 rounded-xl mb-4 shadow-lg">

          <View className="flex-row items-center mb-2">
            {/* Mini profile picture */}
            <TouchableOpacity onPress={()=>setProfileModalVisible(true)}>
                 <Image style={{width: 50, height: 50}} resizeMode='contain'
               source={defualtPic}
               className="w-28 h-28 rounded-full m-2"
             />
            </TouchableOpacity>
            <View>
              <Text className="font-bold text-lg">emma</Text>
              <Text className="text-gray-500 text-sm">12 Mar 2026</Text>
            </View>
          </View>

          <Text className="font-semibold mt-1">Destination: Library</Text>
          <Text>From: Main Gate</Text>
          <Text>Description: Need a ride to library</Text>
          <Text>Wait Time: 5 mins</Text>

          <View className="flex-row mt-3 justify-between">
            <TouchableOpacity className="bg-green-500 px-4 py-2 rounded-xl">
              <Text className="text-white font-semibold">Call</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-green-700 px-4 py-2 rounded-xl">
              <Text className="text-white font-semibold">WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Another Post */}
        <View className="bg-white p-4 rounded-xl mb-4 shadow-lg">

          <View className="flex-row items-center mb-2">
            <TouchableOpacity onPress={()=>setProfileModalVisible(true)}>
                <Image style={{width: 50, height: 50}} resizeMode='contain '
               source={defualtPic}
               className="w-28 h-28 rounded-full m-2"
             />
            </TouchableOpacity>
            <View>
              <Text className="font-bold text-lg">ismael</Text>
              <Text className="text-gray-500 text-sm">12 Mar 2026</Text>
            </View>
          </View>

          <Text className="font-semibold mt-1">Destination: Hostel</Text>
          <Text>From: Computer Lab</Text>
          <Text>Description: Going back to hostel</Text>
          <Text>Wait Time: 10 mins</Text>

          <View className="flex-row mt-3 justify-between">
            <TouchableOpacity className="bg-green-500 px-4 py-2 rounded-xl">
              <Text className="text-white font-semibold">Call</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-green-700 px-4 py-2 rounded-xl">
              <Text className="text-white font-semibold">WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>

      </KeyboardAwareScrollView>

      {/* Create Post Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.title}>Create Ride Share</Text>
            <TextInput placeholder="Current Location" style={styles.input}/>
            <TextInput placeholder="Destination" style={styles.input}/>
            <TextInput placeholder="Description" style={styles.input}/>
            <TextInput placeholder="Wait Time (minutes)" style={styles.input}/>
            <TouchableOpacity style={styles.postButton}>
              <Text style={{color:"#fff"}}>Post</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>setModalVisible(false)} style={{marginTop:10}}>
              <Text style={{color:"red"}}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Profile Image Modal */}
      <Modal visible={profileModalVisible} animationType="fade" transparent>
        <View style={styles.overlay}>
          <View style={[styles.modalBox,{alignItems:'center'}]}>
            <Image style={{width: 150, height: 150}} resizeMode='contain'
               source={defualtPic}
               className="w-28 h-28 rounded-full"
             />
            <TouchableOpacity onPress={()=>setProfileModalVisible(false)} style={{marginTop:15}}>
              <Text style={{color:"gray"}}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  )
}

export default Share

const styles = StyleSheet.create({
  overlay:{
    flex:1,
    backgroundColor:'rgba(0,0,0,0.4)',
    justifyContent:'center',
    alignItems:'center'
  },
  modalBox:{
    backgroundColor:'white',
    width:'85%',
    padding:25,
    borderRadius:20
  },
  title:{
    fontSize:18,
    fontWeight:'700',
    marginBottom:15
  },
  input:{
    borderWidth:1,
    borderColor:'#ddd',
    padding:12,
    borderRadius:10,
    marginBottom:12
  },
  postButton:{
    backgroundColor:'#fb923c',
    padding:14,
    borderRadius:12,
    alignItems:'center'
  }
})