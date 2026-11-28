
import 'react-native-gesture-handler';
import React from 'react';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerToggleButton
} from '@react-navigation/drawer';

import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';
import AboutScreen from './AboutScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();


function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: () => (
            <DrawerToggleButton tintColor="#222222" />
          ),
        }}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
}


function AboutStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerLeft: () => (
            <DrawerToggleButton tintColor="#222222" />
          ),
        }}
      />
    </Stack.Navigator>
  );
}


export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="HomeDrawer"
          screenOptions={{
            headerShown: false,
            drawerType: 'front',
            swipeEnabled: true,
            drawerActiveBackgroundColor: '#DCEEFF',
            drawerActiveTintColor: '#2196F3',
            drawerInactiveTintColor: '#333333',
            drawerStyle: {
              backgroundColor: '#FFFFFF',
              width: 260,
            },
          }}
        >
          <Drawer.Screen
            name="HomeDrawer"
            component={HomeStack}
            options={{ title: 'Home' }}
          />

          <Drawer.Screen
            name="AboutDrawer"
            component={AboutStack}
            options={{ title: 'About' }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
