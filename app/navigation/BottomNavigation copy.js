import "react-native-gesture-handler";
import React, { useEffect } from "react";
import { View, Text, Image, TouchableOpacity, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Icons } from "../component/Icon/index";
import { Imp } from "../BasicImport";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import {
  NavigationHelpersContext,
  useNavigationBuilder,
  TabRouter,
  TabActions,
} from "@react-navigation/native";
// Stacks
import { HomeStackScreen } from "./DrawerScreen";
// import {ShowBottomModal} from '../components/ShowModal/ShowBottomModal';
// import {alertData, getProfileStatus} from '../screens/auth/Dashboard';
import { useDispatch, useSelector } from "react-redux";
// import HomeSearch from '../screens/auth/HomeSearch';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Util from "../utilities/util";
// import CommonCreateEvent from '../screens/auth/CommonCreateEvent';

const Tab = createBottomTabNavigator();

export function BottomNavigation({
  initialRouteName,
  children,
  screenOptions,
  tabBarStyle,
  contentStyle,
}) {
  const { state, navigation, descriptors, NavigationContent } =
    useNavigationBuilder(TabRouter, {
      children,
      screenOptions,
      initialRouteName,
    });

  return (
    <NavigationContent>
      <View style={[{ flexDirection: "row" }, tabBarStyle]}>
        {state.routes.map((route) => (
          <Pressable
            key={route.key}
            onPress={() => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!event.defaultPrevented) {
                navigation.dispatch({
                  ...TabActions.jumpTo(route.name),
                  target: state.key,
                });
              }
            }}
            style={{ flex: 1 }}
          >
            <Text>{descriptors[route.key].options.title || route.name}</Text>
          </Pressable>
        ))}
      </View>
      <View style={[{ flex: 1 }, contentStyle]}>
        {state.routes.map((route, i) => {
          return (
            <View
              key={route.key}
              style={[
                StyleSheet.absoluteFill,
                { display: i === state.index ? "flex" : "none" },
              ]}
            >
              {descriptors[route.key].render()}
            </View>
          );
        })}
      </View>
    </NavigationContent>
  );
}
