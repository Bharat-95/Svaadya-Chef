import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, DrawerActions} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/Octicons'


type Address = {
  id?: string;
  fullName: string;
  phone: string;
  houseNo: string;
  floor: string;
  area: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
};

type RootStackParamList = {
  AddressSelector: {userId: string};
  MyAccount: undefined;
  Home:undefined;
  Menu:undefined;
};

const Header: React.FC = () => {
  const [location, setLocation] = useState('Fetching...');
  const [userId, setUserId] = useState<string | null>(null);
  const [profilePic, setProfilePic] = useState<string>('');
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } else {
      const auth = await Geolocation.requestAuthorization('whenInUse');
      return auth === 'granted';
    }
  };

  const fetchLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      setLocation('Permission denied');
      return;
    }

    Geolocation.getCurrentPosition(
      async pos => {
        const {latitude, longitude} = pos.coords;
        try {
          const response = await axios.get(
            'https://maps.googleapis.com/maps/api/geocode/json',
            {
              params: {
                latlng: `${latitude},${longitude}`,
                key: 'AIzaSyCcO1v8IBFD3vLnDLBh7SR_hCkP7qD9isI',
              },
            },
          );

          const address = response.data?.results?.[0]?.formatted_address;
          setLocation(address || 'Location not found');
        } catch (err) {
          console.error('Geocoding failed:', err);
          setLocation('Unable to fetch location');
        }
      },
      error => {
        console.error('Location error:', error);
        setLocation('Error getting coordinates');
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };

  const fetchUserAndAddress = async () => {
    try {
      const phone = await AsyncStorage.getItem('userToken');
      if (!phone) return;
  
      const userRes = await axios.get(`https://svaadya-backend.onrender.com/chef-user/${phone}`);
      const user = userRes.data?.user;
      if (user?.id) {
        setUserId(user.id);
        await AsyncStorage.setItem('userId', user.id); 
        setProfilePic(user.photoUrl || '');
  
        const addrRes = await axios.get(`https://svaadya-backend.onrender.com/user/addresses/${user.id}`);
        if (addrRes.data.success && addrRes.data.addresses.length > 0) {
          const addr = addrRes.data.addresses[0];
          setLocation(`${addr.houseNo}, ${addr.area}, ${addr.city}`);
        }
      }
    } catch (err) {
      console.error('Error fetching user or address:', err);
    }
  };
  

  useEffect(() => {
    fetchLocation();
    fetchUserAndAddress();
  }, []);

  return (
    <View style={styles.container}>
     <TouchableOpacity onPress={() => navigation.navigate('Home')}>
      <Icon name='home' size={36} color='#D62828' />
     </TouchableOpacity>
     <TouchableOpacity onPress={() => navigation.navigate('Menu')}>
     <Image  source={require('../assets/Menu.png')} style={styles.menuIcon}/>
    
     </TouchableOpacity>
     <TouchableOpacity>
      <Image source={require('../assets/Orders.png')}  style={styles.orderIcon} />
     </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('MyAccount')}>
  <Icon1 name='person' size={36} color='#D62828'/>
</TouchableOpacity>

    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#F5EEDC',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
    elevation:5,
    shadowColor:'#000',
    shadowOffset: { width: 0, height: 1 },
    shadowRadius:2,
    shadowOpacity: 0.3,
  },
  leftContainer: {
    flex: 1,
  },
  deliverTo: {
    fontSize: 12,
    color: '#777',
    fontFamily: 'Poppins-Regular',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  locationMain: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
    fontFamily: 'Poppins-SemiBold',
    maxWidth: 180,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderColor: '#D62828',
    borderWidth: 1,
    backgroundColor: '#eee',
  },
  menuIcon:{
    height:40,
    width:48,
    objectFit:'cover'
  },
  orderIcon:{
    height:40,
    width:50,
    objectFit:'cover'
  }
});
