import { SafeAreaView, StyleSheet, Text, View, Platform, StatusBar } from 'react-native'
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import React, { useRef, useState, useEffect } from 'react';
import Header from './components/Header';

const App = () => {
  const navigationRef = useNavigationContainerRef();
  const [currentRoute, setCurrentRoute] = useState<string | undefined>();


  useEffect(() => {
    const timeout = setTimeout(() => {
      if (navigationRef.isReady()) {
        setCurrentRoute(navigationRef.getCurrentRoute()?.name);
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [navigationRef]);

  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5EEDC" />
      <SafeAreaView style={styles.safeArea} />
        <NavigationContainer
          ref={navigationRef}
          onStateChange={() => {
            const routeName = navigationRef.getCurrentRoute()?.name;
            setCurrentRoute(routeName);
          }}
        >
        
          <AppNavigator />
          {currentRoute !== 'Login' && currentRoute !== 'Register' && currentRoute!=='Otp' &&  currentRoute!=='MyAccount' && currentRoute!=='AddressSelector' &&  <Header/>}
        </NavigationContainer>
   
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5EEDC',
    flex: 1,
  },
  safeArea: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});
