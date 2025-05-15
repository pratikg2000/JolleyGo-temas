// import React from "react";
// import { createDrawerNavigator } from "@react-navigation/drawer";
// import { DrawerContent } from "./DrawerMenu/index";
// import { Imp } from "../BasicImport";
// import { useWindowDimensions } from "react-native";

// // StackScreen
// import { DetailStackScreen, HomeStackScreen } from "./DrawerScreen";
// import Dashboard from "../screens/Dashboard";
// import { BottomNavigation } from "../navigation/BottomNavigation";

// const Drawer = createDrawerNavigator();

// export const DrawerScreen = (props) => {
//   const dimensions = useWindowDimensions();

//   return (
//     <Drawer.Navigator
//       overlayColor="transparent"
//       initialRouteName="Home"
//       screenOptions={{
//         drawerPosition: "left",
//         gestureEnabled: false,
//         drawerStyle: { width: "80%" },
//       }}
//       drawerContent={(props) => <DrawerContent {...props} />}
//       drawerType="front"
//       drawerPosition="left"
//       keyboardDismissMode="on-drag"
//     >
//       <Drawer.Screen
//         options={{ headerShown: false, swipeEnabled: true }}
//         name="Home"
//         component={BottomNavigation}
//       />
//       <Drawer.Screen
//         name="HomeStack"
//         component={HomeStackScreen}
//         options={{ headerShown: false }}
//       />
//       <Drawer.Screen name="DetailsStack" component={DetailStackScreen} />

//       {/* <Drawer.Screen name="ConferenceDetails" component={ConferenceStackScreen} /> */}
//     </Drawer.Navigator>
//   );
// };
