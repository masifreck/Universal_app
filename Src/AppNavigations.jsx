import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// screen imports
import Splash from './Screens/Splash';
import Login from './Screens/Login';
import Dashboard from './Screens/Dashboard';
import UpdateLoading from './Screens/Loading/UpdateLoading';
import NetworkError from './Screens/NetworkError';
import CreateLoading from './Screens/Loading/CreateLoading';
import MainLoading from './Screens/Loading/MainLoading';
import LoadingDetails from './Screens/Loading/LoadingDetails';
const Stack = createNativeStackNavigator();
const AppNavigations = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
       
        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Dashboard"
          component={Dashboard}
          options={{headerShown: false}}
        />
       
        <Stack.Screen
          name="NetworkError"
          component={NetworkError}
          options={{headerShown: false}}
        />
        <Stack.Screen
        name='createloading'
        component={CreateLoading}
        options={{headerShown:false}}
        />
        <Stack.Screen
        name='mainloadingscreen'
        component={MainLoading}
        options={{headerShown:false}}
        />
         <Stack.Screen
        name='loadingdetails'
        component={LoadingDetails}
        options={{headerShown:false}}
        />
         <Stack.Screen
        name='updateloading'
        component={UpdateLoading}
        options={{headerShown:false}}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigations;
