import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  AddDish: undefined;
  Home: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const AddItem = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <TouchableOpacity
      style={styles.AddItemContainer}
      onPress={() => navigation.navigate('AddDish')}
    >
      <Text style={styles.AddDish}>Add New Dish +</Text>
    </TouchableOpacity>
  );
};

export default AddItem;

const styles = StyleSheet.create({
  AddItemContainer: {
    backgroundColor: '#D62828',
    marginHorizontal: 20,
    marginTop: 10,
    padding: 13,
    elevation: 5,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    alignItems: 'center',
  },
  AddDish: {
    color: '#FAF5EB',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
  },
});
