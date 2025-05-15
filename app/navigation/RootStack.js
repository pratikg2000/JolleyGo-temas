import React, { useEffect } from "react";
import {
  CardStyleInterpolators,
  createStackNavigator,
} from "@react-navigation/stack";
// Stack
import { DrawerScreen } from "./Drawer";

import FourthAmmendment from "../screens/FourthAmmendment";

import { Platform } from "react-native";
import Login from "../screens/Login";
import { useSelector } from "react-redux";
import EditProfile from "../screens/EditProfile";
import SelectOutLet from "../screens/SelectOutLet";
import TaskScreen from "../screens/TaskScreen";
import BottomNavigation from "./BottomNavigation";
import CompleteTaskView from "../screens/CompleteTaskView";
import SupervisorSelectOutLet from "../screens/supervisorScreen/SupervisorSelectOutLet";
import SupervisorTaskView from "../screens/supervisorScreen/SupervisorTaskView";
import SupervisorBottomNavigation from "./SupervisorBottomNavigation";
import TaskRedoScreen from "../screens/TaskRedoScreen";
import { setSelectedOutlet } from "../redux/slices/authSlice";
// import {DrawerScreen} from './Drawer';

const RootStack = createStackNavigator();
const ManagerStack = createStackNavigator();
const SupervisorStack = createStackNavigator();

const ManagerStackScreen = () => {
  const outletSelected = useSelector((state) => state.auth.selectedOutlet?.id);

  return (
    <ManagerStack.Navigator
      initialRouteName={outletSelected ? "Home" : "SelectOutLet"}
      screenOptions={{ headerShown: false }}
    >
      <ManagerStack.Screen name="SelectOutLet" component={SelectOutLet} />
      <ManagerStack.Screen name="Home" component={BottomNavigation} />
      <ManagerStack.Screen name="TaskScreen" component={TaskScreen} />
      <ManagerStack.Screen name="EditProfile" component={EditProfile} />
      <ManagerStack.Screen
        name="CompleteTaskView"
        component={CompleteTaskView}
      />
      <ManagerStack.Screen name="TaskRedoScreen" component={TaskRedoScreen} />
    </ManagerStack.Navigator>
  );
};

const SupervisorStackScreen = () => {
  const outletSelected = useSelector((state) => state.auth.selectedOutlet?.id);
  return (
    <SupervisorStack.Navigator
      initialRouteName={
        outletSelected ? "Supervisor" : "SupervisorSelectOutLet"
      }
      screenOptions={{ headerShown: false }}
    >
      <SupervisorStack.Screen
        name="SupervisorSelectOutLet"
        component={SupervisorSelectOutLet}
      />
      <SupervisorStack.Screen
        name="Supervisor"
        component={SupervisorBottomNavigation}
      />
      <SupervisorStack.Screen name="EditProfile" component={EditProfile} />
      <SupervisorStack.Screen
        name="SupervisorTaskView"
        component={SupervisorTaskView}
      />
      <SupervisorStack.Screen
        name="CompleteTaskView"
        component={CompleteTaskView}
      />
    </SupervisorStack.Navigator>
  );
};

export const RootStackScreen = () => {
  const userDatas = useSelector((state) => state.auth.userDetails);
  console.log("userDatas", userDatas);

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {!userDatas ? (
        <RootStack.Screen name="Login" component={Login} />
      ) : userDatas.user.role_name === "Manager" ? (
        <RootStack.Screen name="ManagerFlow" component={ManagerStackScreen} />
      ) : (
        <RootStack.Screen
          name="SupervisorFlow"
          component={SupervisorStackScreen}
        />
      )}
    </RootStack.Navigator>
  );
};
