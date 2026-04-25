import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home';
import Login from '../screens/Login';
import Otp from '../screens/Otp';
import Register from '../screens/Register'
import Splash from '../screens/Splash';
import MyAccount from '../screens/MyAccount'
import AddressSelector from '../screens/AddressSelectorScreen'
import AddDish from '../screens/AddDishScreen';
import Menu from '../screens/Menu';



const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
     <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
    <Stack.Screen name='Login' component={Login}/>
    <Stack.Screen name='Otp' component={Otp}/>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Register" component={Register} />
    <Stack.Screen name="MyAccount" component={MyAccount} />
    <Stack.Screen name="AddressSelector" component={AddressSelector} />
     <Stack.Screen name="AddDish" component={AddDish} />
       <Stack.Screen name="Menu" component={Menu} />

    
  </Stack.Navigator>
);

export default AppNavigator;
