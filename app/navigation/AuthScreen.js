import React, {Component} from 'react';
import {createStackNavigator} from '@react-navigation/stack';

// Screens


import { Platform } from 'react-native';
import MobileVerification from '../screens/MobileVerification';
import OtpVerification from '../screens/OtpVerification';

const optionsBlank = () => {
  return {
    headerShown: false,
    animationEnabled: Platform.select({
      ios: true,
      android: true,
    }),
  };
};

const AuthStack = createStackNavigator();
export const AuthStackScreen = () => (
  <AuthStack.Navigator initialRouteName="MobileVerification">
    <AuthStack.Screen
      name="MobileVerification"
      component={MobileVerification}
      options={optionsBlank}
    />
    <AuthStack.Screen
      name="OtpVerification"
      component={OtpVerification}
      options={optionsBlank}
    />
  </AuthStack.Navigator>
);
