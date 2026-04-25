import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'react-native-image-picker';
import { Asset } from 'react-native-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import DropDownPicker from 'react-native-dropdown-picker';

type RootStackParamList = {
  AddDishScreen: undefined;
  Home: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'AddDishScreen'>;

const AddDishScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [servingSize, setServingSize] = useState('');
  const [spiceLevel, setSpiceLevel] = useState('');
  const [images, setImages] = useState<Asset[]>([]);
  const [prepTime, setPrepTime] = useState('');
  const [availability, setAvailability] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const [categoryOpen, setCategoryOpen] = useState(false);
  const [category, setCategory] = useState('');
  const [categoryItems, setCategoryItems] = useState([
    { label: 'Rice', value: 'Rice' },
    { label: 'Starter', value: 'Starter' },
    { label: 'Curry', value: 'Curry' },
    { label: 'Snacks', value: 'Snacks' },
    { label: 'Sweets', value: 'Sweets' },
    { label: 'Roti', value: 'Roti' },
    { label: 'Chinese', value: 'Chinese' },
    { label: 'Pickle', value: 'Pickle' },
  ]);

  const [typeOpen, setTypeOpen] = useState(false);
  const [type, setType] = useState<'Veg' | 'Non-Veg'>('Veg');
  const [typeItems, setTypeItems] = useState([
    { label: 'Veg', value: 'Veg' },
    { label: 'Non-Veg', value: 'Non-Veg' },
  ]);

  const [prepOpen, setPrepOpen] = useState(false);
  const [prepItems, setPrepItems] = useState(
    Array.from({ length: 12 }, (_, i) => {
      const minutes = (i + 1) * 10; // 10, 20, ..., 120
      return { label: `${minutes} minutes`, value: minutes.toString() };
    })
  );

  const [availOpen, setAvailOpen] = useState(false);
  const [availItems, setAvailItems] = useState([
    { label: 'Available', value: 'Available' },
    { label: 'Not Available', value: 'Not Available' },
  ]);

  const pickImages = () => {
    ImagePicker.launchImageLibrary(
      { mediaType: 'photo', selectionLimit: 5 },
      response => {
        if (response.assets) {
          setImages(response.assets);
        }
      }
    );
  };

  const submitDish = async () => {
     if (isSubmitting) return; 
    const phone = await AsyncStorage.getItem('userToken');
    if (!name || !description || !category || !type || !prepTime || !price || !servingSize || !spiceLevel) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    setIsSubmitting(true); 

    try {
      const chefRes = await fetch(`https://svaadya-backend.onrender.com/chef-user/${phone}`);
      const chefData = await chefRes.json();
      const chefId = chefData?.user?.id;

      if (!chefId) {
        Alert.alert('Error', 'Chef not found');
        return;
      }

      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('type', type);
      formData.append('availability', String(availability));
      formData.append('prepTime', prepTime);
      formData.append('price', price);
      formData.append('servingSize', servingSize);
      formData.append('spiceLevel', spiceLevel);
      formData.append('chefId', chefId);

      images.forEach((img, index) => {
        if (img.uri) {
          formData.append('images', {
            uri: img.uri,
            type: img.type ?? 'image/jpeg',
            name: img.fileName ?? `image_${index}.jpg`,
          } as any);
        }
      });

      const res = await fetch('https://svaadya-backend.onrender.com/add-menu', {
        method: 'POST',
        body: formData,
      });

      const result = await res.json();
      if (result.success) {
        Alert.alert('Success', 'Dish added successfully');
        navigation.goBack();
      } else {
        Alert.alert('Error', result.message || 'Failed to add dish');
      }
    } catch (err) {
      console.error('Upload error:', err);
      Alert.alert('Error', 'Something went wrong');
    }
    finally {
    setIsSubmitting(false); 
  }
  };

  const renderForm = () => (
    <View style={styles.formContainer}>
      <Text style={styles.Title}>Add Dish</Text>

      <TextInput
        style={styles.input}
        placeholder="Dish Name"
        placeholderTextColor="black"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        placeholderTextColor="black"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      <TextInput
        style={styles.input}
        placeholder="Price (₹)"
        placeholderTextColor="black"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Serving Size (e.g., 1 person)"
        placeholderTextColor="black"
        value={servingSize}
        onChangeText={setServingSize}
      />
      <TextInput
        style={styles.input}
        placeholder="Spice Level (e.g., Mild, Medium, Spicy)"
        placeholderTextColor="black"
        value={spiceLevel}
        onChangeText={setSpiceLevel}
      />

      <View style={styles.dropdownContainer}>
        <DropDownPicker
          open={categoryOpen}
          value={category}
          items={categoryItems}
          setOpen={setCategoryOpen}
          setValue={setCategory}
          setItems={setCategoryItems}
          placeholder="Select Category"
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropDownContainerStyle}
          zIndex={1000}
          listMode="SCROLLVIEW" 
        />
      </View>

      <View style={styles.dropdownContainer}>
        <DropDownPicker
          open={typeOpen}
          value={type}
          items={typeItems}
          setOpen={setTypeOpen}
          setValue={setType}
          setItems={setTypeItems}
          placeholder="Select Type"
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropDownContainerStyle}
          containerStyle={{ marginTop: 10 }}
          zIndex={900}
          listMode="SCROLLVIEW"
        />
      </View>

      <View style={styles.dropdownContainer}>
        <DropDownPicker
          open={prepOpen}
          value={prepTime}
          items={prepItems}
          setOpen={setPrepOpen}
          setValue={setPrepTime}
          setItems={setPrepItems}
          placeholder="Select Prep Time"
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropDownContainerStyle}
          containerStyle={{ marginTop: 10 }}
          zIndex={800}
          listMode="SCROLLVIEW"
        />
      </View>

      <View style={styles.dropdownContainer}>
        <DropDownPicker
          open={availOpen}
          value={availability ? 'Available' : 'Not Available'}
          items={availItems}
          setOpen={setAvailOpen}
          setValue={(val: any) => setAvailability(val === 'Available')}
          setItems={setAvailItems}
          placeholder="Select Availability"
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropDownContainerStyle}
          containerStyle={{ marginTop: 10 }}
          zIndex={700}
          listMode="SCROLLVIEW"
        />
      </View>

      <TouchableOpacity onPress={pickImages} style={styles.imageButton}>
        <Text style={{ color: '#fff' }}>Pick Images</Text>
      </TouchableOpacity>

      <View style={styles.previewContainer}>
        {images.map((img, i) => (
          <Image key={i} source={{ uri: img.uri }} style={{ width: 80, height: 80, margin: 5 }} />
        ))}
      </View>

      <TouchableOpacity
  onPress={submitDish}
  style={styles.submitButton}
  disabled={isSubmitting}
>
  <Text style={{ color: '#fff' }}>
    {isSubmitting ? 'Adding...' : 'Add Dish'}
  </Text>
</TouchableOpacity>

    </View>
  );

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      nestedScrollEnabled={true}
    >
      {renderForm()}
    </ScrollView>
  );
};

export default AddDishScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F5EEDC',
    flexGrow: 1,
  },
  formContainer: {
    flexGrow: 1,
  },
  Title: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#FF0000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
    color: 'black',
  },
  dropdownContainer: {
    marginBottom: 12,
  },
  dropdown: {
    borderColor: '#bbb',
    backgroundColor: '#F5EEDC',
  },
  dropDownContainerStyle: {
    borderColor: '#bbb',
    backgroundColor: '#F5EEDC',
  },
  imageButton: {
    backgroundColor: '#D62828',
    padding: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  previewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 10,
  },
  submitButton: {
    backgroundColor: '#28a745',
    padding: 12,
    alignItems: 'center',
    borderRadius: 6,
    marginTop: 20,
  },
});