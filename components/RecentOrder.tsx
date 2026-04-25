import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';

const RecentOrder = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Orders</Text>


      <TouchableOpacity style={styles.orderCard}>
        <Image source={require('../assets/Biryani.png')} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>Chicken Biryani</Text>
          <Text style={styles.id}>#2548745</Text>
          <Text style={styles.time}>Delivered 2h ago</Text>
        </View>
        <Icon name="arrow-forward-ios" size={16} color="#888" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.orderCard}>
        <Image source={require('../assets/Biryani.png')} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>Chicken Biryani</Text>
          <Text style={styles.id}>#2548745</Text>
          <Text style={styles.time}>Delivered 2h ago</Text>
        </View>
        <Icon name="arrow-forward-ios" size={16} color="#888" />
      </TouchableOpacity>
    </View>
  );
};

export default RecentOrder;

const styles = StyleSheet.create({
    container: {
      backgroundColor: '#F5EEDC',
      paddingHorizontal: 20,
      marginTop: 20,
      marginBottom:40
      
    },
    title: {
      fontSize: 18,
      fontFamily: 'Poppins-SemiBold',
      color: '#D62828',
      marginBottom: 12,
    },
    orderCard: {
      backgroundColor: '#FAF5EB',
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
      borderRadius: 6,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      marginBottom: 8,
    },
    image: {
      height: 50,
      width: 50,
      borderRadius: 5,
      marginRight: 10,
    },
    info: {
      flex: 1,
    },
    name: {
      fontSize: 15,
      fontFamily: 'Poppins-Medium',
      color: '#000',
    },
    id: {
      fontSize: 13,
      color: '#BBBBBB',
      marginTop: 2,
    },
    time: {
      fontSize: 12,
      color: '#BBBBBB',
      marginTop: 1,
    },
  });
  