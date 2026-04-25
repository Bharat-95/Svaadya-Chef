import React, { useState, useEffect } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ActiveOrder from '../components/ActiveOrders';
import TodayOrders from '../components/TodayOrders';
import TotalEarnings from '../components/TotalEarnings';
import AddItem from '../components/AddItem';
import Status from '../components/Status';
import Menu from '../components/Menu';
import RecentOrder from '../components/RecentOrder';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ChefUser = {
  id: string;
  phone: string;
  fullName: string;
  email?: string;
  photoUrl: string;
  role: string;
  availability: boolean;
};

const Home = () => {
  const [chef, setChef] = useState<ChefUser | null>(null);



  useEffect(() => {
    const fetchChef = async () => {
      try {
        const phone = await AsyncStorage.getItem('userToken');
        const response = await fetch(
          `https://svaadya-backend.onrender.com/chef-user/${phone}`
        );
        const data = await response.json();
        if (data.success) {
          setChef(data.user);
        }
      } catch (error) {
        console.error('Error fetching chef:', error);
      }
    };

    fetchChef();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.DashBoard}>DashBoard</Text>

      <View style={styles.rowContainer}>
        {chef ? (
          <Status userId={chef.id} initialStatus={chef.availability} />
        ) : (
          <Text style={{ padding: 10 }}>Loading status...</Text>
        )}

        <Menu />
      </View>

      <ActiveOrder />

      <View style={styles.Viewcontainer}>
        <View style={styles.cardWrapper}>
          <TodayOrders />
        </View>
        <View style={styles.cardWrapper}>
          <TotalEarnings />
        </View>
      </View>

      <AddItem />
      <RecentOrder />
    </ScrollView>
  );
};

export default Home;



const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5EEDC',
    flex: 1,
    paddingTop: '10%',
  },
  DashBoard: {
    textAlign: 'center',
    fontSize: 28,
    fontFamily: 'Poppins-SemiBold',
    color: '#FF0000',
  },
  Viewcontainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    justifyContent: 'space-between',
    gap:10
  },

  cardWrapper: {
    flex: 1,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 25,
    gap: 10,
  },
  
});
