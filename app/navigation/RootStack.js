import React, {useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
// Stack
import {DrawerScreen} from './Drawer';

import FourthAmmendment from '../screens/FourthAmmendment';
import Search from '../screens/Search';
import DetailChildList from '../screens/DetailChildList';
import Details from '../screens/Details';
import CategoryView from '../screens/CategoryView';
import RelatedDetailPage from '../screens/RelatedDetailPage';
import { Subscriptions } from '../screens/Subscription';
import { Platform } from 'react-native';
import { SubscriptionIOS } from '../screens/SubscriptionIOS';

// import {DrawerScreen} from './Drawer';

const RootStack = createStackNavigator();

export const RootStackScreen = ({subDetails}) => {
  console.log('subDetails', subDetails);
  return (
    <RootStack.Navigator
      screenOptions={{ animationEnabled: true, headerShown: false }}
    >
      {!subDetails ? (
        <>
          {Platform.OS === "android" ? (
            <RootStack.Screen
              name="Subscriptions"
              component={Subscriptions}
              options={{ animationEnabled: true }}
              //   initialParams={{notif: notifiy}}
            />
          ) : (
            <RootStack.Screen
              name="SubscriptionIOS"
              component={SubscriptionIOS}
              options={{ animationEnabled: true }}
              //   initialParams={{notif: notifiy}}
            />
          )}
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
        name="FourthAmmendment"
        component={FourthAmmendment}
        options={{ animationEnabled: true }}
      />
      <RootStack.Screen
        name="Search"
        component={Search}
        options={{ animationEnabled: true }}
      />
      <RootStack.Screen
        name="DetailChildList"
        component={DetailChildList}
        options={{ animationEnabled: true }}
      />
      <RootStack.Screen
        name="Details"
        component={Details}
        options={{ animationEnabled: true }}
      />
      <RootStack.Screen
        name="CategoryView"
        component={CategoryView}
        options={{ animationEnabled: true }}
      />
      <RootStack.Screen
        name="RelatedDetailPage"
        component={RelatedDetailPage}
        options={{ animationEnabled: true }}
      />
      {/* <RootStack.Screen
        name="DrawerScreen"
        component={DrawerScreen}
        options={{animationEnabled: true}}
      /> */}
    </RootStack.Navigator>
  );
};
