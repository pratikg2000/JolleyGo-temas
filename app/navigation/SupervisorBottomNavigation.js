import React from "react";
import { View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Notification from "../screens/Notification";
import EditProfile from "../screens/EditProfile";
import SupervisorDashboard from "../screens/supervisorScreen/SupervisorDashboard";

const Tab = createBottomTabNavigator();

export default function SupervisorBottomNavigation() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === "SupervisorDashboard") {
            return (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={size}
                color={color}
              />
            );
          } else if (route.name === "EditProfile") {
            return (
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={size}
                color={color}
              />
            );
          } else if (route.name === "Notification") {
            return (
              <MaterialCommunityIcons
                name={focused ? "bell" : "bell-outline"}
                size={size}
                color={color}
              />
            );
          }
        },
        tabBarHideOnKeyboard: false,
        tabBarActiveTintColor: "#1E5948",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="SupervisorDashboard" component={SupervisorDashboard} />
      <Tab.Screen name="EditProfile" component={EditProfile} />
      <Tab.Screen name="Notification" component={Notification} />
    </Tab.Navigator>
  );
}
