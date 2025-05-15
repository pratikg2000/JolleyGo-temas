import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import { scale } from "react-native-size-matters";
import CompletedTasks from "../screens/CompletedTasks";
import PendingTasks from "../screens/PendingTasks";

const Tab = createMaterialTopTabNavigator();

const TabScreen = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: {
          fontSize: scale(14),
          fontWeight: "bold",
        },
        tabBarIndicatorStyle: { backgroundColor: "black" },
      }}
    >
      <Tab.Screen name="Completed" component={CompletedTasks} />
      <Tab.Screen name="Pending" component={PendingTasks} />
    </Tab.Navigator>
  );
};

export default TabScreen;
