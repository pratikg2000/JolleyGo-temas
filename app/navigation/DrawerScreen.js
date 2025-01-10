import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Image, Platform, Text, View } from 'react-native';
import { Imp } from '../BasicImport';
import {
  HeaderLeftPaper,
  HeaderRightPaper,
} from './DrawerHeader/index';



const optionsDash = (
  menu = false,
  right = true,
  color = '#000',
  backgroundColor = '#fff',
  notificationColor = '#898888',
  showNotification,
  showProfile,
) => {
  return (
    <Nav Dashboard={true} />
  )
};

// Home Screens :
import Dashboard from '../screens/Dashboard';
import Login from '../screens/Login';
import Nav from '../component/Nav/Nav';
import FastImage from 'react-native-fast-image';
import FourthAmmendment from '../screens/FourthAmmendment';
import Search from '../screens/Search';
import Details from '../screens/Details';
import RelatedDetailPage from '../screens/RelatedDetailPage';

const HomeStack = createStackNavigator();
const DetailsStack = createStackNavigator();

export const HomeStackScreen = () => {
  return (
    <>
      <HomeStack.Navigator headerMode={'none'} initialRouteName="Dashboard">
        <HomeStack.Screen
          name="Dashboard"
          component={Dashboard}
          options={({}) => optionsDash(true, true)}
        />
        <HomeStack.Screen
          name="FourthAmmendment"
          component={FourthAmmendment}
          options={({}) => optionsDash(true, true)}
        />
        <HomeStack.Screen
          name="Search"
          component={Search}
          options={({}) => optionsDash(true, true)}
        />
        <HomeStack.Screen
          name="Details"
          component={Details}
          options={({}) => optionsDash(true, true)}
        />
      </HomeStack.Navigator>
    </>
  );
};

export const DetailStackScreen = () => {
  return (
    <>
      <DetailsStack.Navigator initialRouteName="RelatedDetailPage">
        <DetailsStack.Screen
          name="RelatedDetailPage"
          component={RelatedDetailPage}
          options={({}) => optionsDash(true, true)}
        />
      </DetailsStack.Navigator>
    </>
  );
};



