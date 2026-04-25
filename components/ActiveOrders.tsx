import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import  Icon from 'react-native-vector-icons/MaterialIcons'

const Home = () => {
  return (
    <View>
      <View style={styles.ActiveContainer}>
        <Text style={styles.ActiveTitle}>Active Orders</Text>
        <TouchableOpacity style={styles.ActiveTouchable}>
          <View>
            <Image source={require('../assets/Biryani.png')} style={styles.ActiveImage} />
          </View>
          <View style={styles.ActiveItem}>
            <Text style={styles.ActiveOrderName}>Chicken Biryani</Text>
            <Text style={styles.ActiveOrderNo}>#2545481</Text>
            <Text style={styles.ActiveOrderTime}>15-20 mins</Text>
          </View>
          <Icon name='keyboard-arrow-right' size={30}/>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({

  ActiveContainer:{
    backgroundColor:'#FAF5EB',
    marginHorizontal:20,
    marginVertical:10,
    padding:10,
    marginTop:15,
    elevation:5,
    borderRadius:5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
   
  },
  ActiveTitle:{
    color:'#FF0000',
    fontSize:20,
    fontFamily:'Poppins-Medium',
    textAlign:'left',
    paddingLeft:10
  },
  ActiveTouchable:{
  justifyContent:'space-between',
  width:'100%',
  flexDirection:'row',
  alignItems:'center'
  },
  ActiveImage:{
    height:120,
    width:120,
    objectFit:'contain',
  },
  ActiveItem:{
  },
  ActiveOrderName: {
    color: '#FF0000',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 2,
  },
  
  ActiveOrderNo: {
    color: '#888888',
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    marginBottom: 1,
  },
  
  ActiveOrderTime: {
    color: '#888888',
    fontSize: 17,
    fontFamily: 'Poppins-Medium',
  },
  
  DashBoard:{
    textAlign:'center',
     fontSize:28,
     fontFamily:'Poppins-SemiBold',
     color:'#FF0000'
  },

})