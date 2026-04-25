import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Switch,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

type Dish = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  prepTime: number;
  imageUrls: string[];
  availability: boolean;
};

const MenuScreen = () => {
  const navigation = useNavigation<any>();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    const phone = await AsyncStorage.getItem('userToken');
    try {
      const res = await fetch(`https://svaadya-backend.onrender.com/chef-user/${phone}`);
      const chefData = await res.json();
      const chefId = chefData?.user?.id;

      const dishRes = await fetch(`https://svaadya-backend.onrender.com/dishes/${chefId}`);
      const data = await dishRes.json();
      if (data.success) {
        setDishes(data.dishes);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const toggleAvailability = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(
        `https://svaadya-backend.onrender.com/dish/${id}/availability`,
        {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({availability: !currentStatus}),
        },
      );
      const result = await res.json();
      if (result.success) {
        setDishes(prev =>
          prev.map(d =>
            d.id === id ? {...d, availability: !currentStatus} : d,
          ),
        );
      }
    } catch {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const handleDelete = async () => {
    if (!selectedDish) return;
    try {
      const res = await fetch(
        `https://svaadya-backend.onrender.com/delete-dish/${selectedDish.id}`,
        {
          method: 'DELETE',
        },
      );
      const result = await res.json();
      if (result.success) {
        setDishes(prev => prev.filter(d => d.id !== selectedDish.id));
        setModalVisible(false);
      }
    } catch {
      Alert.alert('Error', 'Could not delete dish');
    }
  };

  const renderItem = ({item}: {item: Dish}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        setSelectedDish(item);
        setModalVisible(true);
      }}>
      <Image
        source={{uri: item.imageUrls[0]}}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.meta}>
          {item.category} • ₹{item.price}
        </Text>
        <Text style={styles.meta}>⏱️ {item.prepTime} mins</Text>
        <View style={styles.actions}>
          <Text></Text>
          <View style={styles.switchContainer}>
            <Text style={styles.statusText}>
              {item.availability ? 'Available' : 'Unavailable'}
            </Text>
            <Switch
              value={item.availability}
              onValueChange={() =>
                toggleAvailability(item.id, item.availability)
              }
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Menu</Text>

      <FlatList
        data={dishes}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.container}
      />

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddDish')}>
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>

      <Modal transparent visible={modalVisible} animationType="slide">
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPressOut={() => setModalVisible(false)}>
          <TouchableOpacity style={styles.modalContent} activeOpacity={1}>
            <Text style={styles.modalTitle}>Edit Dish</Text>
            {selectedDish && (
              <>
                <TextInput
                  style={styles.input}
                  value={selectedDish.name}
                  onChangeText={text =>
                    setSelectedDish(prev => prev && {...prev, name: text})
                  }
                />
                <TextInput
                  style={styles.input}
                  value={selectedDish.description}
                  placeholder="Description"
                  multiline
                  onChangeText={text =>
                    setSelectedDish(
                      prev => prev && {...prev, description: text},
                    )
                  }
                />
                <TextInput
                  style={styles.input}
                  value={selectedDish.category}
                  onChangeText={text =>
                    setSelectedDish(prev => prev && {...prev, category: text})
                  }
                />
                <View style={styles.inputWithSymbol}>
                  <Text style={styles.symbol}>₹</Text>
                  <TextInput
                    style={styles.inputNoBorder}
                    value={selectedDish.price.toString()}
                    keyboardType="numeric"
                    placeholder="Price"
                    onChangeText={text =>
                      setSelectedDish(
                        prev => prev && {...prev, price: parseFloat(text)},
                      )
                    }
                  />
                </View>
                 <View style={styles.inputWithSymbol}>

                <TextInput
                  style={styles.inputNoBorder}
                  value={selectedDish.prepTime.toString()}
                  keyboardType="numeric"
                  placeholder="Prep Time (mins)"
                  onChangeText={text =>
                    setSelectedDish(
                      prev => prev && {...prev, prepTime: parseInt(text) || 0},
                    )
                  }
                />
                  <Text style={styles.symbol}> Mins</Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={handleDelete}>
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={() => setModalVisible(false)}>
                  <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
              </>
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default MenuScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5EEDC',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    color: '#FF0000',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  container: {
    padding: 16,
  },
card: {
  flexDirection: 'row',
  marginBottom: 16,
  backgroundColor: '#fff',
  borderRadius: 12,
  elevation: 3,
  overflow: 'hidden',
  minHeight: 120, 
  alignItems:'center'
},

image: {
  width: 110,
  height: '90%',
  borderTopLeftRadius: 12,
  borderBottomLeftRadius: 12,
},
  details: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  meta: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#D62828',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  editText: {
    color: '#fff',
    fontSize: 12,
  },
  switchContainer: {
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    marginBottom: 2,
  },
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#D62828',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  plus: {
    fontSize: 28,
    color: '#fff',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#D62828',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  saveText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  deleteBtn: {
    backgroundColor: '#ff4444',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  inputWithSymbol: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  symbol: {
    fontSize: 16,
    color: '#555',
    marginRight: 4,
  },
  inputNoBorder: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 8,
    color: '#000',
  },
});
