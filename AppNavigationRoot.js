// import "react-native-gesture-handler";
// import React, { useState, useEffect, useRef } from "react";
// import {
//   StatusBar,
//   StyleSheet,
//   LogBox,
//   KeyboardAvoidingView,
//   Platform,
//   View,
//   Alert,
//   Text,
//   PermissionsAndroid,
// } from "react-native";
// import { Imp } from "./app/BasicImport";

// // Drawer
// import { NavigationContainer } from "@react-navigation/native";
// import { RootStackScreen } from "./app/navigation/RootStack";
// // import {AuthContext} from './app/reducer/context';
// // import firebase from '@react-native-firebase/app';

// // Redux
// // import {Provider} from 'react-redux';
// // import {store, persistedStore} from './app/reducer/store';
// // import {PersistGate} from 'redux-persist/integration/react';
// import Toast from "react-native-easy-toast";
// import { SafeAreaProvider } from "react-native-safe-area-context";
// import messaging from "@react-native-firebase/messaging";
// // import CustomStatusBar from './app/screens/auth/CustomStatusBar';
// // import notifee, {EventType} from '@notifee/react-native';
// import notifee, { AndroidImportance, EventType } from "@notifee/react-native";
// // import dynamicLinks from '@react-native-firebase/dynamic-links';
// // import crashlytics from '@react-native-firebase/crashlytics';
// import firebase from "@react-native-firebase/app";
// import { useSelector } from "react-redux";

// //product id from appstoreconnect app->subscriptions

// const AppNavigationRoot = ({}) => {
//   const userData = useSelector((state) => state.auth.userDetails);
//   console.log("userData", userData);

//   const [isLoading, setIsLoading] = useState(true);
//   const [showIntro, setShowIntro] = useState(false);
//   const [isToaster, setIsToaster] = useState(false);
//   const toastRef = useRef();
//   const [subDetails, setSubDetails] = useState(false);

//   useEffect(() => {
//     setShowIntro(false);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 1000);
//   }, []);

//   useEffect(() => {
//     LogBox.ignoreLogs(["Warning: ..."]);
//     LogBox.ignoreAllLogs();
//   });

//   const notificationListener = async () => {
//     messaging().onNotificationOpenedApp((remoteMessage) => {
//       DisplayNotification(remoteMessage);
//     });
//     // Check whether an initial notification is available
//     messaging()
//       .getInitialNotification()
//       .then((remoteMessage) => {
//         if (remoteMessage) {
//           DisplayNotification(remoteMessage);
//         }
//       });

//     messaging().setBackgroundMessageHandler(async (remoteMessage) => {
//       DisplayNotification(remoteMessage);
//     });
//   };

//   // async function DisplayNotification(remoteMessage) {
//   //   // Create a channel
//   //   const channelId = await notifee.createChannel({
//   //     id: "sound",
//   //     name: "Default Channel",
//   //     sound: "doorbell",
//   //     importance: AndroidImportance.HIGH,
//   //   });
//   //   console.log("Hits Root", remoteMessage);
//   //   // Display a notification
//   //   await notifee.displayNotification({
//   //     title: remoteMessage.notification.title,
//   //     body: remoteMessage.notification.body,
//   //     data: remoteMessage,
//   //     ios: {
//   //       foregroundPresentationOptions: {
//   //         badge: true,
//   //         sound: true,
//   //         banner: true,
//   //       },
//   //     },
//   //     android: {
//   //       channelId,
//   //       smallIcon: "ic_small_icon",
//   //     },
//   //   });
//   // }

//   return (
//     <>
//       <StatusBar backgroundColor={"white"} />

//       {isLoading ? (
//         <>
//           {showIntro ? (
//             <>
//               <View
//                 style={{
//                   flex: 1,
//                   flexDirection: "column",
//                   backgroundColor: "blue",
//                 }}
//               ></View>
//             </>
//           ) : (
//             <>
//               <View
//                 style={{
//                   justifyContent: "center",
//                   alignContent: "center",
//                   flex: 1,
//                 }}
//               >
//                 <Text
//                   style={[
//                     Imp.GlobalStyle.fontRegular,
//                     Imp.GlobalStyle.fontBigger,
//                     { color: Imp.COLOR.EXTRA_COLORS.BLACK },
//                     {
//                       marginBottom: Imp.Util.getHeight(5),
//                       justifyContent: "center",
//                       alignContent: "center",
//                       textAlign: "center",
//                     },
//                   ]}
//                 >
//                   JollyGo Teams
//                 </Text>
//               </View>
//               {/* <ImageBackground
//                 resizeMode="contain"
//                 source={Imp.Image.lea_splash}
//                 style={[
//                   Imp.GlobalStyle.flex1,
//                   Imp.GlobalStyle.fullHeight,
//                   Imp.GlobalStyle.fullWidth,
//                   Imp.GlobalStyle.alignItemsCenter,
//                   Imp.GlobalStyle.justifyCenter,
//                   Imp.GlobalStyle.appBackground,
//                   {},
//                 ]}
//               ></ImageBackground> */}
//             </>
//           )}
//         </>
//       ) : (
//         <KeyboardAvoidingView
//           behavior={Platform.OS === "ios" ? "padding" : null}
//           style={{ flex: 1, backgroundColor: "white" }}
//         >
//           <SafeAreaProvider>
//             <NavigationContainer independent={true}>
//               <RootStackScreen userData={userData} />
//               <Toast
//                 style={{
//                   backgroundColor:
//                     isToaster?.type === "error" ? "#e09d94" : "#94abd4",
//                   borderWidth: 2,
//                   borderColor:
//                     isToaster?.type === "error" ? "#e09d94" : "#7c94bf",
//                   width: "90%",
//                   height: 60,
//                   alignSelf: "center",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   top: -50,
//                   shadowColor: "#000",
//                   elevation: 25,
//                   shadowOpacity: 0.5,
//                   shadowRadius: 20,
//                   shadowOffset: {
//                     height: 20,
//                     width: 20,
//                   },
//                   overflow: "hidden",
//                 }}
//                 opacity={0.8}
//                 textStyle={{ color: "black" }}
//                 position="center"
//                 ref={toastRef}
//               />
//             </NavigationContainer>
//           </SafeAreaProvider>
//         </KeyboardAvoidingView>
//       )}
//     </>
//   );
// };

// export default AppNavigationRoot;

// const styles = StyleSheet.create({
//   mainView: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   splashLogo: {
//     height: Imp.Util.getHeight(30),
//     width: Imp.Util.getWidth(50),
//   },
//   container: {
//     flex: 1,
//     resizeMode: "cover",
//     width: "100%",
//   },

//   logoStyleStatic: {
//     height: Imp.Util.getHeight(15),
//     width: Imp.Util.getWidth(15),
//   },
//   logoStyle: {
//     height: Imp.Util.getHeight(350),
//     width: Imp.Util.getWidth(350),
//   },
//   slide: {
//     flex: 1, // Take up all screen
//     height: "100%",
//     backgroundColor: "white",
//     alignItems: "center", // Center horizontally
//   },
//   text: {
//     color: "black",
//     fontSize: Imp.Util.normalize(15),
//     textAlign: "center",
//   },
//   button: {
//     color: Imp.COLOR.EXTRA_COLORS.WHITE,
//     fontFamily: "Avenir",
//     fontSize: Imp.Util.normalize(14),
//     textAlign: "center",
//     padding: Imp.Util.normalize(5),
//     backgroundColor: Imp.COLOR.APP_THEME,
//     paddingHorizontal: Imp.Util.normalize(10),
//     position: "absolute",
//     alignSelf: "center",
//     width: Imp.Util.getWidth(30),
//     bottom: Imp.Util.normalize(40),
//     zIndex: 100000,
//   },
//   ModalInsideView: {
//     zIndex: 1000,
//     backgroundColor: "white",
//     height: Imp.Util.getHeight(35),
//     width: "90%",
//     // padding: Imp.Util.getWidth(2),
//     // paddingHorizontal: Imp.Util.getWidth(2.5),
//     borderRadius: 6,
//   },
// });

// import "react-native-gesture-handler";
// import React, { useState, useEffect, useRef } from "react";
// import {
//   StatusBar,
//   StyleSheet,
//   LogBox,
//   KeyboardAvoidingView,
//   Platform,
//   View,
//   ImageBackground,
//   PermissionsAndroid,
//   Text,
//   TouchableOpacity,
// } from "react-native";
// import { Imp } from "./app/BasicImport";

// // Drawer
// import { NavigationContainer, useNavigation } from "@react-navigation/native";
// import { RootStackScreen } from "./app/navigation/RootStack";
// // Redux
// import Toast from "react-native-easy-toast";
// import { SafeAreaProvider } from "react-native-safe-area-context";
// import { useSelector } from "react-redux";
// import Lottie from "lottie-react-native";
// import { scale, verticalScale } from "react-native-size-matters";

// const AppNavigationRoot = ({}) => {
//   const userData = useSelector((state) => state.auth.userDetails);

//   const [isLoading, setIsLoading] = useState(true);
//   const [showIntro, setShowIntro] = useState(false);
//   const [isToaster, setIsToaster] = useState(false);
//   const toastRef = useRef();
//   useEffect(() => {
//     setShowIntro(false);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 5000);
//   }, []);

//   useEffect(() => {
//     LogBox.ignoreLogs(["Warning: ..."]);
//     LogBox.ignoreAllLogs();
//   });

//   return (
//     <>
//       <StatusBar
//         backgroundColor="transparent"
//         barStyle="light-content"
//         translucent={true}
//       />

//       {isLoading ? (
//         <ImageBackground
//           source={Imp.Image.backgroundimage} // Replace this with your background image
//           style={styles.splashContainer}
//           resizeMode="cover"
//         >
//           <View style={styles.splashContent}>
//             <View>
//               <Lottie
//                 source={require("./app/assets/lottie/SplashScreen.json")}
//                 autoPlay
//                 loop
//                 resizeMode="cover"
//                 style={{ width: scale(200), height: scale(200) }}
//               />
//             </View>
//             <View>
//               <Text
//                 style={[
//                   Imp.GlobalStyle.fontRegular,
//                   Imp.GlobalStyle.fontS22,
//                   { color: "white", textAlign: "center", fontWeight: "700" },
//                 ]}
//               >
//                 JollyGo Teams
//               </Text>
//               <Text
//                 style={[
//                   Imp.GlobalStyle.fontRegular,
//                   Imp.GlobalStyle.fontS14,
//                   {
//                     color: "white",
//                     textAlign: "center",
//                     marginTop: verticalScale(10),
//                     lineHeight: 25,
//                   },
//                 ]}
//               >
//                 Stay on track with daily and one-time tasks – simple, clear, and
//                 team-managed.
//               </Text>
//             </View>
//             <View>
//               <TouchableOpacity
//                 style={{
//                   backgroundColor: "orange",
//                   padding: scale(12),
//                   borderRadius: scale(8),
//                 }}
//               >
//                 <Text
//                   style={[
//                     Imp.GlobalStyle.fontRegular,
//                     Imp.GlobalStyle.fontS14,
//                     {
//                       color: "white",
//                     },
//                   ]}
//                 >
//                   GETSTARTED
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </ImageBackground>
//       ) : (
//         // <KeyboardAvoidingView
//         //   behavior={Platform.OS === "ios" ? "padding" : null}
//         //   style={{ flex: 1, backgroundColor: "white" }}
//         // >
//         //   <SafeAreaProvider>
//         <NavigationContainer independent={true}>
//           <RootStackScreen userData={userData} />
//           <Toast
//             style={{
//               backgroundColor:
//                 isToaster?.type === "error" ? "#e09d94" : "#94abd4",
//               borderWidth: 2,
//               borderColor: isToaster?.type === "error" ? "#e09d94" : "#7c94bf",
//               width: "90%",
//               height: 60,
//               alignSelf: "center",
//               justifyContent: "center",
//               alignItems: "center",
//               top: -50,
//               shadowColor: "#000",
//               elevation: 25,
//               shadowOpacity: 0.5,
//               shadowRadius: 20,
//               shadowOffset: {
//                 height: 20,
//                 width: 20,
//               },
//               overflow: "hidden",
//             }}
//             opacity={0.8}
//             textStyle={{ color: "black" }}
//             position="center"
//             ref={toastRef}
//           />
//         </NavigationContainer>
//         //   </SafeAreaProvider>
//         // </KeyboardAvoidingView>
//       )}
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   splashContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     width: "100%",
//     height: "100%",
//   },
//   splashContent: {
//     justifyContent: "space-evenly",
//     alignItems: "center",
//     flex: 1,
//   },
//   splashLogo: {
//     height: 200, // Adjust logo size as needed
//     width: 200,
//   },
// });

// export default AppNavigationRoot;

import "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import {
  StatusBar,
  StyleSheet,
  LogBox,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Lottie from "lottie-react-native";
import { scale, verticalScale } from "react-native-size-matters";
import { NavigationContainer } from "@react-navigation/native";
import { RootStackScreen } from "./app/navigation/RootStack";
import Toast from "react-native-easy-toast";
import BackgroundImage from "./app/component/Background/BackgroundImage"; // Import the BackgroundImage component
import { Imp } from "./app/BasicImport";

const AppNavigationRoot = () => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userDetails);
  const selectedOutlet = useSelector((state) => state.auth.selectedOutlet);
  const outletid = selectedOutlet?.id;
  const [isLoading, setIsLoading] = useState(true);
  const [isToaster, setIsToaster] = useState(false);
  const [outlets, setOutlets] = useState([]);
  const toastRef = useRef();

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    LogBox.ignoreLogs(["Warning: ..."]);
    LogBox.ignoreAllLogs();
  });
  useEffect(() => {
    fetchOutlets();
  }, []);

  const fetchOutlets = async () => {
    try {
      setIsLoading(true);
      Imp.Util.call_Get_by_URI_Outlet(
        Imp.Constant.ME,
        (response, success) => {
          const outletList = response.user?.outlets || [];
          setOutlets(outletList);
          console.log("setOutlets222222222222", setOutlets);
          // setLoading(false);
        },
        dispatch
      );
    } catch (error) {
      console.log(
        "Failed to fetch outlets:",
        error?.response?.data || error.message
      );
      setIsLoading(false);
    }
  };

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1E5948"
        translucent={true}
      />
      {isLoading ? (
        <BackgroundImage>
          <View style={styles.splashContent}>
            <Lottie
              source={require("./app/assets/lottie/SplashScreen.json")}
              autoPlay
              loop
              resizeMode="cover"
              style={{
                width: scale(200),
                height: scale(200),
                // backgroundColor: "white",
              }}
            />
            <View>
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS22,
                  { color: "white", textAlign: "center", fontWeight: "700" },
                ]}
              >
                JollyGo Teams
              </Text>
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS14,
                  {
                    color: "white",
                    textAlign: "center",
                    marginTop: verticalScale(10),
                    lineHeight: 25,
                    marginHorizontal: scale(30),
                  },
                ]}
              >
                Stay on track with daily and one-time tasks – simple, clear, and
                team-managed.
              </Text>
            </View>
            <TouchableOpacity
              style={{
                backgroundColor: "orange",
                padding: scale(12),
                borderRadius: scale(8),
              }}
              // onPress={}
            >
              <Text
                style={[
                  Imp.GlobalStyle.fontRegular,
                  Imp.GlobalStyle.fontS14,
                  {
                    color: "white",
                  },
                ]}
              >
                GET STARTED
              </Text>
            </TouchableOpacity>
          </View>
        </BackgroundImage>
      ) : (
        <NavigationContainer independent={true}>
          <RootStackScreen userData={userData} />
          <Toast
            style={{
              backgroundColor:
                isToaster?.type === "error" ? "#e09d94" : "#94abd4",
              borderWidth: 2,
              borderColor: isToaster?.type === "error" ? "#e09d94" : "#7c94bf",
              width: "90%",
              height: 60,
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
              top: -50,
              shadowColor: "#000",
              elevation: 25,
              shadowOpacity: 0.5,
              shadowRadius: 20,
              shadowOffset: {
                height: 20,
                width: 20,
              },
              overflow: "hidden",
            }}
            opacity={0.8}
            textStyle={{ color: "black" }}
            position="center"
            ref={toastRef}
          />
        </NavigationContainer>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  splashContent: {
    justifyContent: "space-evenly",
    alignItems: "center",
    flex: 1,
  },
});

export default AppNavigationRoot;
