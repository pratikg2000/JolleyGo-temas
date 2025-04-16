import React, {useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
// Stack
import {DrawerScreen} from './Drawer';

import FourthAmmendment from '../screens/FourthAmmendment';

import { Platform } from 'react-native';
import Login from '../screens/Login';
import { useSelector } from "react-redux";
import EditProfile from '../screens/EditProfile';

// import {DrawerScreen} from './Drawer';

const RootStack = createStackNavigator();

export const RootStackScreen = ({ userData }) => {
   const userDatas = useSelector((state) => state.auth.userDetails);
    console.log("userDatas", userDatas);
   return (
     <RootStack.Navigator
       screenOptions={{ animationEnabled: true, headerShown: false }}
     >
       {!userDatas ? (
         <>
           <RootStack.Screen
             name="Login"
             component={Login}
             options={{ animationEnabled: true }}
             //   initialParams={{notif: notifiy}}
           />
         </>
       ) : (
         <RootStack.Screen
           name="App"
           component={DrawerScreen}
           options={{ animationEnabled: true }}
           //   initialParams={{notif: notifiy}}
         />
       )}
       <RootStack.Screen
         name="DrawerScreen"
         component={DrawerScreen}
         options={{ animationEnabled: true }}
         //   initialParams={{notif: notifiy}}
       />
       <RootStack.Screen
         name="EditProfile"
         component={EditProfile}
         options={{ animationEnabled: true }}
       />
     </RootStack.Navigator>
   );
};
