// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';

// const optionsDash = (
//   menu = false,
//   right = true,
//   color = '#000',
//   backgroundColor = '#fff',
//   notificationColor = '#898888',
//   showNotification,
//   showProfile,
// ) => {
//   return (
//     <Nav Dashboard={true} />
//   )
// };

// // Home Screens :
// import Dashboard from '../screens/Dashboard';
// import Nav from '../component/Nav/Nav';
// import FourthAmmendment from '../screens/FourthAmmendment';

// const HomeStack = createStackNavigator();
// const DetailsStack = createStackNavigator();

// export const HomeStackScreen = () => {
//   return (
//     <>
//       <HomeStack.Navigator
//         screenOptions={{ headerShown: false }}
//         initialRouteName="Dashboard"
//       >
//         <HomeStack.Screen
//           name="Dashboard"
//           component={Dashboard}
//           options={({}) => optionsDash(true, true)}
//         />
//       </HomeStack.Navigator>
//     </>
//   );
// };

// export const DetailStackScreen = () => {
//   return (
//     <>
//       <DetailsStack.Navigator initialRouteName="RelatedDetailPage">
//         {/* <DetailsStack.Screen
//           name="RelatedDetailPage"
//           component={RelatedDetailPage}
//           options={({}) => optionsDash(true, true)}
//         /> */}
//       </DetailsStack.Navigator>
//     </>
//   );
// };
