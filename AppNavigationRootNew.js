import "react-native-gesture-handler";
import React, { useState, useEffect, useRef } from "react";
import {
  StatusBar,
  ImageBackground,
  StyleSheet,
  LogBox,
  KeyboardAvoidingView,
  Platform,
  View,
  Alert,
} from "react-native";
import { Imp } from "./app/BasicImport";

// Drawer
import { NavigationContainer } from "@react-navigation/native";
import { RootStackScreen } from "./app/navigation/RootStack";
// import {AuthContext} from './app/reducer/context';
// import firebase from '@react-native-firebase/app';

// Redux
// import {Provider} from 'react-redux';
// import {store, persistedStore} from './app/reducer/store';
// import {PersistGate} from 'redux-persist/integration/react';
import Toast from "react-native-easy-toast";
import { SafeAreaProvider } from "react-native-safe-area-context";
import messaging from "@react-native-firebase/messaging";
// import CustomStatusBar from './app/screens/auth/CustomStatusBar';
// import notifee, {EventType} from '@notifee/react-native';
import notifee, { AndroidImportance, EventType } from "@notifee/react-native";
// import dynamicLinks from '@react-native-firebase/dynamic-links';
// import crashlytics from '@react-native-firebase/crashlytics';
import firebase from "@react-native-firebase/app";

import {
  PurchaseError,
  useIAP,
  validateReceiptIos,
  setup,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  flushFailedPurchasesCachedAsPendingAndroid,
  requestSubscription,
  getSubscriptions,
  deepLinkToSubscriptionsAndroid,
} from "react-native-iap";

const errorLog = ({ message, error }) => {
  console.error("An error happened", message, error);
};

const isIos = Platform.OS === "ios";
setup({ storekitMode: "STOREKIT_HYBRID_MODE" });

//product id from appstoreconnect app->subscriptions
const subscriptionSkus = Platform.select({
  ios: ["yearly_plan", "monthly_plan"],
  android: ["leo_law_app"],
});
const AppNavigationRoot = ({}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [isToaster, setIsToaster] = useState(false);
  const toastRef = useRef();
  const [subDetails, setSubDetails] = useState(false);
  const purchaseUpdateSubscription = useRef(null);
  const purchaseErrorSubscription = useRef(null);
  const {
    connected,
    subscriptions, //returns subscriptions for this app.
    getSubscriptions, //Gets available subsctiptions for this app.
    currentPurchase, //current purchase for the tranasction
    finishTransaction,
    purchaseHistory, //return the purchase history of the user on the device (sandbox user in dev)
    getPurchaseHistory, //gets users purchase history
    initConnection,
    getAvailablePurchases,
    purchaseErrorListener,
    purchaseUpdatedListener,
    flushFailedPurchasesCachedAsPendingAndroid,
    requestSubscription,
    deepLinkToSubscriptionsAndroid,
  } = useIAP();

  useEffect(() => {
    setShowIntro(false);
    setTimeout(() => {
      setIsLoading(false);
    }, 6000);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await initConnection();
        {
          Platform.OS === "android" &&
            (await flushFailedPurchasesCachedAsPendingAndroid());
        }
      } catch (error) {
        console.error("Error in fetchData:", error);
      }
    };

    const handleGetSubscriptions = async () => {
      try {
        setIsLoading(false);
        const data = await getSubscriptions({ skus: subscriptionSkus });
        console.log("Subscription data:", data);
        // setSubDetails(false);
      } catch (error) {
        console.error("Error in handleGetSubscriptions:", error);
      }
    };

    const cleanupSubscriptions = () => {
      if (purchaseUpdateSubscription.current) {
        purchaseUpdateSubscription.current.remove();
        purchaseUpdateSubscription.current = null;
      }

      if (purchaseErrorSubscription.current) {
        purchaseErrorSubscription.current.remove();
        purchaseErrorSubscription.current = null;
      }
    };

    const initialize = async () => {
      try {
        await fetchData();
        await handleGetSubscriptions();
      } catch (error) {
        console.error("Initialization error:", error);
      }
    };

    initialize();

    return cleanupSubscriptions;
  }, [subscriptionSkus]);

  const handleGetPurchaseHistory = async () => {
    try {
      await getPurchaseHistory();
    } catch (error) {
      errorLog({ message: "handleGetPurchaseHistory", error });
    }
  };

  useEffect(() => {
    //setLoader(true);
    console.log("first purchase history check");
    handleGetPurchaseHistory();
  }, [connected]);

  // const handleGetSubscriptions = async () => {
  //   try {
  //     console.log("first handle GetSubscriptions");
  //     await getSubscriptions({ skus: subscriptionSkus });
  //   } catch (error) {
  //     errorLog({ message: "handleGetSubscriptions", error });
  //   }
  // };

  // useEffect(() => {
  //   handleGetSubscriptions();
  // }, [connected]);

  useEffect(() => {
    // ... listen if connected, purchaseHistory and subscriptions exist
    console.log("purchase History Response ", purchaseHistory);
    if (
      purchaseHistory.find(
        (x) => x.productId === (subscriptionSkus[0] || subscriptionSkus[1])
      )
    ) {
      console.log("Purchase Found ");
      // setSubDetails(true);

      checkSubscriptions();
      //navigation.navigate('DrawerScreen');
    } else {
      console.log("Purchase Not Found ");

      setSubDetails(false);
    }
  }, [connected, purchaseHistory, subscriptions]);

  const checkSubscriptions = async () => {
    try {
      const purchases = await getAvailablePurchases();
      console.log("Active Subscription:", purchases);

      if (purchases) {
        if (purchases.length > 0) {
          Alert.alert("Active subscriptions found");

          purchases.forEach((purchase) => {
            console.log("Active Subscription:", purchase);
          });

          if (Platform.OS === "ios") {
            console.log("first Reciept Found ios");

            const isTestEnvironment = false;
            //send receipt body to apple server to validete
            const appleReceiptResponse = await validateReceiptIos(
              {
                "receipt-data": receipt,
                password: "d906f3cfa5b249a0a89851c3ccf71f81",
              },
              isTestEnvironment
            );

            //if receipt is valid
            if (appleReceiptResponse) {
              const { status } = appleReceiptResponse;
              if (status) {
                console.log("apple Receipt Response true", status);
                setSubDetails(true);
              } else {
                console.log("apple Receipt Response false", status);
                setSubDetails(false);
              }
            }

            return;
          } else {
            setSubDetails(true);
          }
        } else {
          setSubDetails(false);

          Alert.alert("No active subscriptions found");
        }
      } else {
        setSubDetails(false);
      }
    } catch (err) {
      console.error("Error fetching subscriptions", err);
    }
  };

  useEffect(() => {
    const checkCurrentPurchase = async (purchase) => {
      //   setLoader(true)
      console.log("first check Current Purchase");

      if (purchase) {
        console.log("first Purchase found", purchase);

        try {
          const receipt = purchase.transactionReceipt;

          if (receipt) {
            if (Platform.OS === "ios") {
              console.log("first Reciept Found ios");

              const isTestEnvironment = false;
              //send receipt body to apple server to validete
              const appleReceiptResponse = await validateReceiptIos(
                {
                  "receipt-data": receipt,
                  password: "d906f3cfa5b249a0a89851c3ccf71f81",
                },
                isTestEnvironment
              );

              //if receipt is valid
              if (appleReceiptResponse) {
                const { status } = appleReceiptResponse;
                if (status) {
                  console.log("apple Receipt Response true", status);
                  setSubDetails(true);
                } else {
                  console.log("apple Receipt Response false", status);
                  setSubDetails(false);
                }
              }

              return;
            } else {
              try {
                if (currentPurchase?.productId) {
                  await finishTransaction({
                    purchase: currentPurchase,
                    isConsumable: true,
                  });
                }
              } catch (error) {
                console.log("error", error);
                if (error instanceof PurchaseError) {
                  errorLog({
                    message: `[${error.code}]: ${error.message}`,
                    error,
                  });
                } else {
                  errorLog({ message: "handleBuyProduct", error });
                }
              }
              console.log("first Reciept Found Android");

              setSubDetails(true);
            }
          } else {
            console.log("first Reciept Not Found");
          }
        } catch (error) {
          console.log("error", error);
        }
      }
    };
    checkCurrentPurchase(currentPurchase);
  }, [currentPurchase, finishTransaction]);

  useEffect(() => {
    LogBox.ignoreLogs(["Warning: ..."]);
    LogBox.ignoreAllLogs();
  });

  useEffect(() => {
    async function intializeAll() {
      var firebaseConfig = {
        apiKey: "AIzaSyD7iv_TYaqsHB8-5Ea0i6QZz_6MMxl411I",
        projectId: "abacus-d86c1",
        messagingSenderId: "1064961439209",
        appId: "1:1064961439209:android:0c13b36dba0708c4cb4778",
        databaseURL: "",
        storageBucket: "",
      };
      // // Initialize Firebase
      if (!firebase.apps.length) {
        await firebase.initializeApp(firebaseConfig);
      } else {
        firebase.app(); // if already initialized, use that one
      }
      notificationListener();
      console.log("Token in", await messaging().getToken());

      Imp.Util.setFcmTokens(await messaging().getToken());
      const unsubscribe = messaging().onMessage(async (remoteMessage) => {
        console.log("remoteMessage", JSON.stringify(remoteMessage));

        DisplayNotification(remoteMessage);

        notifee.onForegroundEvent(({ type, detail }) => {
          switch (type) {
            case EventType.DISMISSED:
              // console.log(
              //   'User dismissed notification onForegroundEvent',
              //   detail.notification,
              // );
              notifee.cancelAllNotifications();
              break;
            case EventType.PRESS:
              // if (
              //   detail?.notification?.data?.data?.data3 === 'doctor-request'
              // ) {
              //   dispatch(notificationType('doctor-request'));
              // } else if (
              //   detail?.notification?.data?.data?.data3 ===
              //   'doctor-request-accept'
              // ) {
              //   dispatch(notificationType('doctor-request'));
              // } else if (
              //   detail?.notification?.data?.data?.data3 === 'income-report'
              // ) {
              //   dispatch(notificationType('income-report'));
              // }
              notifee.cancelAllNotifications();

              break;
          }
        });

        // Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
      });

      const notificationOpenedListener = messaging().onNotificationOpenedApp(
        (notificationOpen) => {
          console.log("User pressed messaging ", notificationOpen);
        }
      );
      return unsubscribe, notificationOpenedListener;
    }

    intializeAll();
  }, []);

  const notificationListener = async () => {
    messaging().onNotificationOpenedApp((remoteMessage) => {
      DisplayNotification(remoteMessage);
    });
    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          DisplayNotification(remoteMessage);
        }
      });

    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      DisplayNotification(remoteMessage);
    });
  };

  async function DisplayNotification(remoteMessage) {
    // Create a channel
    const channelId = await notifee.createChannel({
      id: "sound",
      name: "Default Channel",
      sound: "doorbell",
      importance: AndroidImportance.HIGH,
    });
    console.log("Hits Root", remoteMessage);
    // Display a notification
    await notifee.displayNotification({
      title: remoteMessage.notification.title,
      body: remoteMessage.notification.body,
      data: remoteMessage,
      ios: {
        foregroundPresentationOptions: {
          badge: true,
          sound: true,
          banner: true,
        },
      },
      android: {
        channelId,
        smallIcon: "ic_small_icon",
      },
    });
  }

  return (
    <>
      <StatusBar backgroundColor={"#1B38A5"} />

      {isLoading ? (
        <>
          {showIntro ? (
            <>
              <View
                style={{
                  flex: 1,
                  flexDirection: "column",
                  backgroundColor: "blue",
                }}
              ></View>
            </>
          ) : (
            <>
              <ImageBackground
                resizeMode="contain"
                source={Imp.Image.lea_splash}
                style={[
                  Imp.GlobalStyle.flex1,
                  Imp.GlobalStyle.fullHeight,
                  Imp.GlobalStyle.fullWidth,
                  Imp.GlobalStyle.alignItemsCenter,
                  Imp.GlobalStyle.justifyCenter,
                  Imp.GlobalStyle.appBackground,
                  {},
                ]}
              ></ImageBackground>
            </>
          )}
        </>
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : null}
          style={{ flex: 1, backgroundColor: "black" }}
        >
          <SafeAreaProvider>
            <NavigationContainer independent={true}>
              <RootStackScreen subDetails={subDetails} />
              <Toast
                style={{
                  backgroundColor:
                    isToaster?.type === "error" ? "#e09d94" : "#94abd4",
                  borderWidth: 2,
                  borderColor:
                    isToaster?.type === "error" ? "#e09d94" : "#7c94bf",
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
          </SafeAreaProvider>
        </KeyboardAvoidingView>
      )}
    </>
  );
};

export default AppNavigationRoot;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  splashLogo: {
    height: Imp.Util.getHeight(30),
    width: Imp.Util.getWidth(50),
  },
  container: {
    flex: 1,
    resizeMode: "cover",
    width: "100%",
  },

  logoStyleStatic: {
    height: Imp.Util.getHeight(15),
    width: Imp.Util.getWidth(15),
  },
  logoStyle: {
    height: Imp.Util.getHeight(350),
    width: Imp.Util.getWidth(350),
  },
  slide: {
    flex: 1, // Take up all screen
    height: "100%",
    backgroundColor: "white",
    alignItems: "center", // Center horizontally
  },
  text: {
    color: "black",
    fontSize: Imp.Util.normalize(15),
    textAlign: "center",
  },
  button: {
    color: Imp.COLOR.EXTRA_COLORS.WHITE,
    fontFamily: "Avenir",
    fontSize: Imp.Util.normalize(14),
    textAlign: "center",
    padding: Imp.Util.normalize(5),
    backgroundColor: Imp.COLOR.APP_THEME,
    paddingHorizontal: Imp.Util.normalize(10),
    position: "absolute",
    alignSelf: "center",
    width: Imp.Util.getWidth(30),
    bottom: Imp.Util.normalize(40),
    zIndex: 100000,
  },
  ModalInsideView: {
    zIndex: 1000,
    backgroundColor: "white",
    height: Imp.Util.getHeight(35),
    width: "90%",
    // padding: Imp.Util.getWidth(2),
    // paddingHorizontal: Imp.Util.getWidth(2.5),
    borderRadius: 6,
  },
});
