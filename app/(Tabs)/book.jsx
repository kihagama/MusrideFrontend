import { StyleSheet, Text, View, Image, TouchableOpacity, Modal, FlatList, TextInput } from 'react-native'
import React, { useState } from 'react'

const riders = [
  { id:1, name:"James", stage:"Main Gate", phone:"0700000001", bike:"Boda Boda", plate:"UFA 234K", image:"https://i.pravatar.cc/150?img=3"},
  { id:2, name:"Michael", stage:"Library Stage", phone:"0700000002", bike:"Motorcycle", plate:"UFB 451L", image:"https://i.pravatar.cc/150?img=5"},
  { id:3, name:"Peter", stage:"Hostel Stage", phone:"0700000003", bike:"Motorcycle", plate:"UFC 662P", image:"https://i.pravatar.cc/150?img=8"},
  { id:4, name:"Daniel", stage:"Science Block", phone:"0700000004", bike:"Motorcycle", plate:"UFD 101A", image:"https://i.pravatar.cc/150?img=10"},
  { id:5, name:"Samuel", stage:"Hostel Gate", phone:"0700000005", bike:"Boda Boda", plate:"UFE 321B", image:"https://i.pravatar.cc/150?img=12"},
  { id:6, name:"Joseph", stage:"Main Parking", phone:"0700000006", bike:"Motorcycle", plate:"UFF 992C", image:"https://i.pravatar.cc/150?img=15"}
]

const Book = () => {

  const [selectedRider,setSelectedRider] = useState(null)
  const [modalVisible,setModalVisible] = useState(false)
  const [search,setSearch] = useState("")

  const openDetails = (rider)=>{
    setSelectedRider(rider)
    setModalVisible(true)
  }

  const renderRider = ({item}) => (
    <View style={styles.card}>
      <Image source={{uri:item.image}} style={styles.avatar}/>
      <View style={{flex:1}}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.stage}>Stage: {item.stage}</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.callButton}>
          <Text style={styles.buttonText}>Call</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.detailsButton}
          onPress={()=>openDetails(item)}
        >
          <Text style={styles.buttonText}>Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <View style={{flex:1, backgroundColor:"#2f6d2f"}}>

      {/* Curved Header + Title + Search */}
      <View style={styles.headerContainer}>
        <View style={styles.curve}>
          <Text style={styles.headerTitle}>Available Riders</Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search by name or stage..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable Riders List */}
      <FlatList
        data={riders}
        renderItem={renderRider}
        keyExtractor={(item)=>item.id.toString()}
        contentContainerStyle={{paddingHorizontal:20, paddingTop:10, paddingBottom:40}}
      />

      {/* Details Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            {selectedRider && (
              <>
                <Image source={{uri:selectedRider.image}} style={styles.modalImage}/>
                <Text style={styles.modalName}>{selectedRider.name}</Text>
                <Text style={styles.modalText}>Stage: {selectedRider.stage}</Text>
                <Text style={styles.modalText}>Bike: {selectedRider.bike}</Text>
                <Text style={styles.modalText}>Plate Number: {selectedRider.plate}</Text>
                <Text style={styles.modalText}>Phone: {selectedRider.phone}</Text>
              </>
            )}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={()=>setModalVisible(false)}
            >
              <Text style={{color:"#fff"}}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  )
}

export default Book

const styles = StyleSheet.create({

  headerContainer:{
    backgroundColor:"transparent",
    paddingBottom:15
  },

  curve:{
    position:"absolute",
    top:-120,
    width:'140%',
    height:300,
    backgroundColor:'#fb923c',
    borderBottomLeftRadius:300,
    borderBottomRightRadius:300,
    left:'-18%',
    justifyContent:'center',
    alignItems:'center'
  },

  headerTitle:{
    marginTop:130,
    fontSize:24,
    fontWeight:'700',
    color:'#fff'
  },

  searchContainer:{
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal:20,
    marginTop:190,
    marginBottom:10,
    
  },

  searchInput:{
    flex:1,
    backgroundColor:'#fff',
    padding:12,
    borderRadius:10,
    marginRight:10
  },

  searchButton:{
    backgroundColor:'#fb923c',
    paddingVertical:12,
    paddingHorizontal:18,
    borderRadius:10
  },

  searchText:{
    color:'#fff',
    fontWeight:'600'
  },

  card:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:15,
    marginBottom:15,
    flexDirection:'row',
    alignItems:'center'
  },

  avatar:{
    width:55,
    height:55,
    borderRadius:30,
    marginRight:12
  },

  name:{
    fontSize:16,
    fontWeight:'700'
  },

  stage:{
    color:'gray'
  },

  buttons:{
    flexDirection:'row',
    gap:6
  },

  callButton:{
    backgroundColor:'#2ecc71',
    paddingVertical:6,
    paddingHorizontal:12,
    borderRadius:8
  },

  detailsButton:{
    backgroundColor:'#fb923c',
    paddingVertical:6,
    paddingHorizontal:12,
    borderRadius:8
  },

  buttonText:{
    color:'#fff',
    fontWeight:'600'
  },

  overlay:{
    flex:1,
    backgroundColor:'rgba(0,0,0,0.5)',
    justifyContent:'center',
    alignItems:'center'
  },

  modalBox:{
    backgroundColor:'#fff',
    width:'85%',
    padding:25,
    borderRadius:20,
    alignItems:'center'
  },

  modalImage:{
    width:90,
    height:90,
    borderRadius:50,
    marginBottom:10
  },

  modalName:{
    fontSize:20,
    fontWeight:'700',
    marginBottom:10
  },

  modalText:{
    fontSize:16,
    marginBottom:4
  },

  closeButton:{
    backgroundColor:'#fb923c',
    paddingVertical:10,
    paddingHorizontal:25,
    borderRadius:10,
    marginTop:15
  }

})