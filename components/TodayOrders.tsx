import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const TodayOrders = () => {
  return (
    <TouchableOpacity style={styles.TodayOrderContainer}>
      <Text style={styles.TodayOrderTitle}>Today Orders</Text>
        <Text style={styles.OrdersNo}>32 Orders</Text>
    </TouchableOpacity>
  )
}

export default TodayOrders

const styles = StyleSheet.create({
    TodayOrderContainer: {
      backgroundColor: '#FAF5EB',
      padding: 10,
      flex: 1,
      borderRadius: 6,
      elevation: 4, // Android shadow
      shadowColor: '#000', // iOS shadow
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    TodayOrderTitle: {
      color: '#FF0000',
      fontSize: 17,
      fontFamily: 'Poppins-Medium',
    },
    OrdersNo:{
        color: '#888888',
        fontSize: 15,
        fontFamily: 'Poppins-regular',
    }
  });
  