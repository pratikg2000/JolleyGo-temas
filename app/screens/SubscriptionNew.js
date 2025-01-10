import React, { useEffect, useState, useRef } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Platform,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Modal,
} from "react-native";
import Toast from "react-native-simple-toast";

import {
  PurchaseError,
  requestSubscription,
  useIAP,
  validateReceiptIos,
  getSubscriptions,
  validateReceiptAndroid,
  finishTransaction,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  flushFailedPurchasesCachedAsPendingAndroid,
  deepLinkToSubscriptionsAndroid,
} from "react-native-iap";
import { useNavigation } from "@react-navigation/native";
import { LoaderIndicator } from "../component/loader";
import CustomStatusBarWhite from "../component/CustomStatusBarWhite";
import Util from "../utilities/util";
import WebView from "react-native-webview";
import { Imp } from "../BasicImport";

const errorLog = ({ message, error }) => {
  console.error("An error happened", message, error);
};

const isIos = Platform.OS === "ios";

//product id from appstoreconnect app->subscriptions
const subscriptionSkus = Platform.select({
  ios: ["MONTHLY_PLAN", "YEARLY_PLAN"],
  android: ["leo_law_app"],
});

export const Subscriptions = () => {
  //useIAP - easy way to access react-native-iap methods to
  //get your products, purchases, subscriptions, callback
  //and error handlers.
  const { navigate } = useNavigation();

  const {
    connected,
    subscriptions, //returns subscriptions for this app.
    //Gets available subsctiptions for this app.
    currentPurchase, //current purchase for the tranasction
    purchaseHistory, //return the purchase history of the user on the device (sandbox user in dev)
    getPurchaseHistory, //gets users purchase history
  } = useIAP();

  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const [loader, setLoader] = useState(true);
  const [subscriptionList, setSubscriptionList] = useState([]);
  const [purchaseHis, setPurchaseHistory] = useState([]);
  const [webUrl, setWebUrl] = useState("");
  const [contentView, setContentView] = useState(false);

  const purchaseUpdateSubscription = useRef(null);
  const purchaseErrorSubscription = useRef(null);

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
        const data = await getSubscriptions({ skus: subscriptionSkus });
        console.log("Subscription data:", data);
        setSubscriptionList(data[0].subscriptionOfferDetails);
        setLoader(false);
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

  const handlePurchaseUpdate = async (purchase) => {
    console.log("purchaseUpdatedListener", purchase);
    const receipt = purchase.transactionReceipt;
    console.log("receipt", receipt);
    if (receipt) {
      try {
        if (purchase?.productId) {
          await finishTransaction({
            purchase: purchase,
            isConsumable: false,
          });
        }
        setLoader(false);
        navigation.navigate("DrawerScreen");
      } catch (error) {
        setLoader(false);

        console.log("error", error);
        if (error instanceof PurchaseError) {
          errorLog({
            message: `[${error.code}]: ${error.message}`,
            error,
          });
        } else {
          setLoader(false);

          errorLog({ message: "handleBuyProduct", error });
        }
      }
    }
  };

  function handlePurchaseError(error) {
    console.warn("purchaseErrorListener", error);
  }

  // const handleGetPurchaseHistory = async () => {
  //   try {
  //     const purchase = await getPurchaseHistory();
  //     setPurchaseHistory(purchase);
  //     console.log("first getPurchaseHistory");
  //   } catch (error) {
  //     errorLog({ message: "handleGetPurchaseHistory", error });
  //   }
  // };

  // useEffect(() => {
  //   setLoader(true);
  //   console.log("first history check");
  //   handleGetPurchaseHistory();
  // }, [connected]);

  // const handleGetSubscriptions = async () => {
  //   try {
  //     const subs = await getSubscriptions({ skus: subscriptionSkus });
  //     console.log(
  //       "subscription : ",
  //       JSON.stringify(subs[0].subscriptionOfferDetails)
  //     );
  //     setSubscriptionList(subs[0].subscriptionOfferDetails);
  //   } catch (error) {
  //     errorLog({ message: "handleGetSubscriptions", error });
  //   }
  // };

  // useEffect(() => {
  //   setLoader(true);
  //   handleGetSubscriptions();
  // }, [connected]);

  // useEffect(() => {
  //   console.log("subscriptions : :", purchaseHistory);
  //   // ... listen if connected, purchaseHistory and subscriptions exist
  //   setTimeout(() => {
  //     setLoader(false);
  //   }, 1000);
  //   if (
  //     purchaseHistory.find(
  //       (x) => x.productId === (subscriptionSkus[0] || subscriptionSkus[1])
  //     )
  //   ) {
  //     console.log("first purchase History subscriptions");
  //     navigation.navigate("DrawerScreen");
  //   }
  // }, [connected, purchaseHistory, subscriptions]);

  const handleBuySubscription = async (subs) => {
    console.log("handleBuySubscription", subs);
    const sku = "leo_law_app";
    const offerToken =
      Platform.OS === "android" ? subs?.offerToken || null : null;
    console.log("first handleBuySubscription");

    try {
      await requestSubscription({
        sku,
        ...(offerToken && {
          subscriptionOffers: [{ sku, offerToken }],
        }),
      });
    } catch (error) {
      if (error instanceof PurchaseError) {
        errorLog({ message: `[${error.code}]: ${error.message}`, error });
        Toast.show("Something went wrong! please try again", Toast.SHORT);
        setLoading(false);
      } else {
        Toast.show("Something went wrong! please try again", Toast.SHORT);
        setLoading(false);

        errorLog({ message: "handleBuySubscription", error });
      }
    }
  };

  // useEffect(() => {
  //   const checkCurrentPurchase = async (purchase) => {
  //     console.log("first checkCurrentPurchase", purchase);

  //     if (purchase) {
  //       try {
  //         const receipt = purchase.transactionReceipt;
  //         if (receipt) {
  //           if (Platform.OS === "ios") {
  //             const isTestEnvironment = false;

  //             //send receipt body to apple server to validete
  //             const appleReceiptResponse = await validateReceiptIos(
  //               {
  //                 "receipt-data": receipt,
  //                 password: "d906f3cfa5b249a0a89851c3ccf71f81",
  //               },
  //               isTestEnvironment
  //             );

  //             //if receipt is valid
  //             if (appleReceiptResponse) {
  //               const { status } = appleReceiptResponse;
  //               console.log("apple Receipt Response", status);
  //               setLoading(false);
  //               if (status) {
  //                 navigation.navigate("DrawerScreen");
  //                 setLoader(false);
  //               }
  //             }

  //             return;
  //           } else {
  //             try {
  //               navigation.navigate("DrawerScreen");
  //               const ackResults = await finishTransaction(purchase);
  //               console.log("ackResults ", ackResults);
  //               setLoading(false);
  //               setLoader(false);
  //             } catch (error) {
  //               setLoading(false);
  //               console.log(error);
  //             }
  //           }
  //         }
  //       } catch (error) {
  //         setLoader(false);
  //         console.log("error", error);
  //       }
  //     } else {
  //       try {
  //         if (currentPurchase?.productId) {
  //           await finishTransaction({
  //             purchase: currentPurchase,
  //             isConsumable: true,
  //           });
  //         }
  //       } catch (error) {
  //         setLoader(false);

  //         console.log("error", error);
  //         if (error instanceof PurchaseError) {
  //           errorLog({
  //             message: `[${error.code}]: ${error.message}`,
  //             error,
  //           });
  //         } else {
  //           setLoader(false);

  //           errorLog({ message: "handleBuyProduct", error });
  //         }
  //       }
  //     }
  //   };
  //   checkCurrentPurchase(currentPurchase);
  // }, [currentPurchase, finishTransaction]);

  // Set up listeners using useRef
  useEffect(() => {
    purchaseUpdateSubscription.current =
      purchaseUpdatedListener(handlePurchaseUpdate);
    purchaseErrorSubscription.current =
      purchaseErrorListener(handlePurchaseError);

    return () => {
      if (purchaseUpdateSubscription.current) {
        purchaseUpdateSubscription.current.remove();
        purchaseUpdateSubscription.current = null;
      }

      if (purchaseErrorSubscription.current) {
        purchaseErrorSubscription.current.remove();
        purchaseErrorSubscription.current = null;
      }
    };
  }, []);

  return (
    <>
      {loader ? (
        <LoaderIndicator />
      ) : (
        <>
          <CustomStatusBarWhite />
          <SafeAreaView>
            <ScrollView>
              <View style={{ padding: 10 }}>
                <Text
                  style={{
                    fontSize: 26,
                    textAlign: "center",
                    paddingBottom: 15,
                    color: "red",
                    fontWeight: "bold",
                  }}
                >
                  Subscribe
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    textAlign: "center",
                    paddingBottom: 15,
                    color: "black",
                    fontWeight: "bold",
                  }}
                >
                  LEO LAW
                </Text>
                <Text style={styles.listItem}>
                  Unlock your access to LEO LAW!
                </Text>
                <Text
                  style={
                    (styles.listItem,
                    {
                      fontWeight: "500",
                      textAlign: "center",
                      marginTop: 10,
                      fontSize: 20,
                      color: "black",
                    })
                  }
                >
                  CHOOSE YOUR MEMBERSHIP PLAN
                </Text>
                <View style={{ marginTop: 10 }}>
                  {subscriptionList.map((subscription, index) => {
                    const owned = purchaseHistory.find(
                      (s) => s?.productId === subscription.basePlanId
                    );
                    //console.log("basePlanIds", subscriptionList);
                    return (
                      <>
                        {subscription?.basePlanId === "base-leo-law-app" ? (
                          <View style={styles.box} key={index}>
                            {/* {subscription?.introductoryPriceSubscriptionPeriodIOS && (
                        <>
                          <Text style={styles.specialTag}>SPECIAL OFFER</Text>
                        </>
                      )} */}
                            <View
                              style={{
                                flex: 1,
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: 10,
                              }}
                            >
                              <Text
                                style={{
                                  paddingBottom: 10,
                                  fontSize: 18,
                                  color: "black",
                                  textTransform: "uppercase",
                                  fontFamily: "Poppins-Bold",
                                }}
                              >
                                1 MONTH PLAN
                              </Text>
                              <Text
                                style={{
                                  paddingBottom: 10,
                                  fontSize: 18,
                                  color: "black",
                                  textTransform: "uppercase",
                                  fontFamily: "Poppins-Bold",
                                }}
                              >
                                {
                                  subscription?.pricingPhases
                                    .pricingPhaseList[0].formattedPrice
                                }
                              </Text>
                            </View>

                            <Text
                              style={{
                                paddingBottom: 20,
                                color: "black",
                                fontFamily: "Poppins-SemiBold",
                              }}
                            >
                              For the price of a cup of coffee each month,
                              you'll have full premium access to the LEO LAW
                              Search and Seizure App.
                            </Text>
                            {owned && (
                              <Text
                                style={{
                                  textAlign: "center",
                                  marginBottom: 10,
                                }}
                              >
                                You are Subscribed to this plan!
                              </Text>
                            )}
                            {owned && (
                              <TouchableOpacity
                                style={[
                                  styles.button,
                                  { backgroundColor: "#0071bc" },
                                ]}
                                onPress={() => {
                                  navigation.navigate("DrawerScreen");
                                }}
                              >
                                <Text style={styles.buttonText}>
                                  Continue to App
                                </Text>
                              </TouchableOpacity>
                            )}
                            {loading && <ActivityIndicator size="large" />}
                            {!loading && !owned && (
                              <TouchableOpacity
                                style={styles.button}
                                onPress={() => {
                                  setLoading(true);
                                  handleBuySubscription(subscription);
                                }}
                              >
                                <Text style={styles.buttonText}>Subscribe</Text>
                              </TouchableOpacity>
                            )}
                          </View>
                        ) : (
                          <View style={styles.box} key={index}>
                            {/* {subscription?.introductoryPriceSubscriptionPeriodIOS && (
                        <>
                          <Text style={styles.specialTag}>SPECIAL OFFER</Text>
                        </>
                      )} */}
                            <View
                              style={{
                                flex: 1,
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: 10,
                              }}
                            >
                              <Text
                                style={{
                                  paddingBottom: 10,
                                  fontSize: 18,
                                  color: "black",
                                  textTransform: "uppercase",
                                  fontFamily: "Poppins-Bold",
                                }}
                              >
                                1 YEAR PLAN
                              </Text>
                              <Text
                                style={{
                                  paddingBottom: 10,
                                  fontSize: 18,
                                  color: "black",
                                  textTransform: "uppercase",
                                  fontFamily: "Poppins-Bold",
                                }}
                              >
                                {
                                  subscription?.pricingPhases
                                    .pricingPhaseList[0].formattedPrice
                                }
                              </Text>
                            </View>

                            <Text
                              style={{
                                paddingBottom: 20,
                                color: "black",
                                fontFamily: "Poppins-SemiBold",
                              }}
                            >
                              Get two months for free when you sign up for
                              annual premium access to the LEO LAW Search and
                              Seizure App.
                            </Text>
                            {owned && (
                              <Text
                                style={{
                                  textAlign: "center",
                                  marginBottom: 10,
                                }}
                              >
                                You are Subscribed to this plan!
                              </Text>
                            )}
                            {owned && (
                              <TouchableOpacity
                                style={[
                                  styles.button,
                                  { backgroundColor: "#0071bc" },
                                ]}
                                onPress={() => {
                                  navigation.navigate("DrawerScreen");
                                }}
                              >
                                <Text style={styles.buttonText}>
                                  Continue to App
                                </Text>
                              </TouchableOpacity>
                            )}
                            {loading && <ActivityIndicator size="large" />}
                            {!loading && !owned && (
                              <TouchableOpacity
                                style={styles.button}
                                onPress={() => {
                                  setLoading(true);
                                  handleBuySubscription(subscription);
                                }}
                              >
                                <Text style={styles.buttonText}>Subscribe</Text>
                              </TouchableOpacity>
                            )}
                          </View>
                        )}
                      </>
                    );
                  })}
                  <View
                    style={{
                      flex: 1,
                      alignSelf: "center",
                      flexDirection: "row",
                      marginTop: Util.getHeight(4),
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        setWebUrl("https://www.usleolaw.com/in/terms-of-use/");

                        setContentView(true);
                      }}
                      style={{
                        alignSelf: "center",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: "600",
                          color: "grey",
                          padding: 10,
                          alignSelf: "center",
                        }}
                      >
                        Terms of Use
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        setWebUrl(
                          "https://www.usleolaw.com/in/privacy-policy/"
                        );
                        setContentView(true);
                      }}
                      style={{ alignSelf: "center" }}
                    >
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: "600",
                          color: "grey",
                          padding: 10,
                          alignSelf: "center",
                        }}
                      >
                        Privacy Policy
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
        </>
      )}

      {contentView && (
        <>
          <Modal
            style={{
              flex: 1,
              backgroundColor: "rgba(52, 52, 52, 2)",
              justifyContent: "center",
              alignItems: "center",
              alignSelf: "center",
            }}
            transparent={true}
          >
            <View
              style={{
                flex: 1,
                backgroundColor: "rgba(52, 52, 52, 0.95)",
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  console.log("first");
                  setContentView(false);
                }}
                style={{
                  paddingRight: 20,
                  paddingTop: 20,
                  position: "absolute",
                  right: 10,
                  top: 10,
                  elevation: 1,
                  zIndex: 1,
                }}
              >
                <Text
                  style={[
                    Imp.GlobalStyle.fontS20,
                    Imp.GlobalStyle.fontSemiBold,
                    { color: "#fff", marginTop: Util.getHeight(5) },
                  ]}
                >
                  ✕ {/* &#x2715; This is Hex code for this icon */}
                </Text>
              </TouchableOpacity>
              <WebView
                contentMode="mobile"
                source={{
                  uri: webUrl,
                }}
                style={{
                  backgroundColor: "rgba(52, 52, 52, 0.5)",
                  marginTop: Util.getHeight(6),
                }}
              />
            </View>
          </Modal>
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  listItem: {
    fontSize: 16,
    paddingLeft: 8,
    paddingBottom: 3,
    textAlign: "center",
    color: "black",
    fontFamily: "Poppins-Regular",
  },
  box: {
    margin: 10,
    marginBottom: 5,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 7,
    shadowColor: "rgba(0, 0, 0, 0.45)",
    shadowOffset: { height: 16, width: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  button: {
    alignItems: "center",
    backgroundColor: "mediumseagreen",
    borderRadius: 8,
    padding: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    textTransform: "uppercase",
    fontFamily: "Poppins-Regular",
  },
  specialTag: {
    color: "white",
    backgroundColor: "crimson",
    width: 125,
    padding: 4,
    fontWeight: "bold",
    fontSize: 12,
    borderRadius: 7,
    marginBottom: 2,
    fontFamily: "Poppins-Regular",
  },
});
