import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';


// 👇 Inline stack type definition
type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  AddDishScreen: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const Menu = () => {
  const [count, setCount] = useState(0);
  const navigation = useNavigation<NavigationProp>();

  useFocusEffect(
  useCallback(() => {
    const fetchDishCount = async () => {
      const phone = await AsyncStorage.getItem('userToken');
      try {
        const res = await fetch(
          `https://svaadya-backend.onrender.com/chef-user/${phone}`,
        );
        const chefData = await res.json();
        const chefId = chefData?.user?.id;

        if (chefId) {
          const dishesRes = await fetch(
            `https://svaadya-backend.onrender.com/dishes/${chefId}`,
          );
          const data = await dishesRes.json();
          if (data.success) {
            const availableDishes = data.dishes.filter((dish: any) => dish.availability === true);
            setCount(availableDishes.length);
          }
        }
      } catch (err) {
        console.error('Error fetching dish count:', err);
      }
    };

    fetchDishCount();
  }, [])
);


  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('Menu')}>
      <Text style={styles.title}>Menu</Text>
      <Text style={styles.count}>
        {count} {count === 1 ? 'Item' : 'Items'}
      </Text>
    </TouchableOpacity>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF5EB',
    padding: 12,
    borderRadius: 6,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FF0000',
    fontSize: 17,
    fontFamily: 'Poppins-Medium',
  },
  count: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#000',
    marginTop: 4,
  },
});
