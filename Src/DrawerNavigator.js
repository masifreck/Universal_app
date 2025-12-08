import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import Dashboard from './screens/Dashboard';
import Loading from './screens/Loading';
import Unloading from './screens/Unloading';
import Fuel from '../screens/Fuel';
import CustomDrawer from '../screens/CustomDrawer';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'slide',
        overlayColor: 'transparent',
      }}>
      
      <Drawer.Screen name="Dashboard" component={Dashboard} />
      <Drawer.Screen name="Loading" component={Loading} />
      <Drawer.Screen name="Unloading" component={Unloading} />
      <Drawer.Screen name="Fuel" component={Fuel} />

    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
