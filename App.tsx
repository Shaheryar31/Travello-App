import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import SplashScreen from './Screens.js/Splash_Screen';
import Screen1 from './Screens.js/Screen1';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Screen2 from './Screens.js/Screen2';
import Screen3 from './Screens.js/Screen3';
import LoginPage from './Screens.js/LoginPage';
import HomePage from './Screens.js/HomePage';
import RegisterPage from './Screens.js/RegisterPage';
import ForgetPassword from './Screens.js/ForgetPassword';
const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen">
        <Stack.Screen
          name="SplashScreen"
          options={{headerShown: false}}
          component={SplashScreen}
        />
        <Stack.Screen
          name="Screen1"
          options={{headerShown: false}}
          component={Screen1}
        />
        <Stack.Screen
          name="Screen2"
          options={{headerShown: false}}
          component={Screen2}
        />
        <Stack.Screen
          name="Screen3"
          options={{headerShown: false}}
          component={Screen3}
        />
        <Stack.Screen
          name="LoginPage"
          options={{headerShown: false}}
          component={LoginPage}
        />
        <Stack.Screen
          name="Home"
          options={{headerShown: false}}
          component={HomePage}
        />
        <Stack.Screen
          name="Register"
          options={{headerShown: false}}
          component={RegisterPage}
        />
        <Stack.Screen
          name="Forget"
          options={{headerShown: false}}
          component={ForgetPassword}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
