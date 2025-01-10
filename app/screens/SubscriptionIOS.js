import React, { useEffect, useState } from "react";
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
  setup,
} from "react-native-iap";
import { useNavigation } from "@react-navigation/native";
import { LoaderIndicator } from "../component/loader";
import Util from "../utilities/util";
import { Imp } from "../BasicImport";
import WebView from "react-native-webview";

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

export const SubscriptionIOS = () => {
  //useIAP - easy way to access react-native-iap methods to
  //get your products, purchases, subscriptions, callback
  //and error handlers.
  const { navigate } = useNavigation();
  const [contentView, setContentView] = useState(false);
  const [webUrl, setWebUrl] = useState("");

  const {
    connected,
    subscriptions, //returns subscriptions for this app.
    getSubscriptions, //Gets available subsctiptions for this app.
    currentPurchase, //current purchase for the tranasction
    finishTransaction,
    purchaseHistory, //return the purchase history of the user on the device (sandbox user in dev)
    getPurchaseHistory, //gets users purchase history
  } = useIAP();

  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const [loader, setLoader] = useState(true);

  const handleGetPurchaseHistory = async () => {
    try {
      await getPurchaseHistory();
      console.log("first getPurchaseHistory");
    } catch (error) {
      setLoader(false);
      errorLog({ message: "handleGetPurchaseHistory", error });
    }
  };

  useEffect(() => {
    setLoader(true);
    console.log("first history check");
    handleGetPurchaseHistory();
  }, [connected]);

  const handleGetSubscriptions = async () => {
    try {
      await getSubscriptions({ skus: subscriptionSkus });
    } catch (error) {
      setLoader(false);
      errorLog({ message: "handleGetSubscriptions", error });
    }
  };

  useEffect(() => {
    setLoader(true);
    handleGetSubscriptions();
  }, [connected]);

  useEffect(() => {
    // ... listen if connected, purchaseHistory and subscriptions exist
    if (
      purchaseHistory.find(
        (x) => x.productId === (subscriptionSkus[0] || subscriptionSkus[1])
      )
    ) {
      console.log("first purchase History subscriptions");
      navigation.navigate("DrawerScreen");
    }
    setTimeout(() => {
      setLoader(false);
    }, 1000);
  }, [connected, purchaseHistory, subscriptions]);

  const handleBuySubscription = async (productId) => {
    console.log("first handleBuySubscription");

    try {
      await requestSubscription({
        sku: productId,
      });
    } catch (error) {
      setLoader(false);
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

  useEffect(() => {
    const checkCurrentPurchase = async (purchase) => {
      console.log("first checkCurrentPurchase");

      if (purchase) {
        try {
          const receipt = purchase.transactionReceipt;
          if (receipt) {
            if (Platform.OS === "ios") {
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
                console.log("apple Receipt Response", status);
                if (status) {
                  navigation.navigate("DrawerScreen");
                  setLoader(false);
                } else {
                  setLoader(false);
                }
              }

              return;
            }
          } else {
            setLoader(false);
          }
        } catch (error) {
          setLoader(false);
          console.log("error", error);
        }
      }
    };
    checkCurrentPurchase(currentPurchase);
  }, [currentPurchase, finishTransaction]);
  return (
    <>
      {loader ? (
        <LoaderIndicator />
      ) : (
        <SafeAreaView>
          <ScrollView>
            <View style={{ padding: 10 }}>
              <Text
                style={{
                  fontSize: 28,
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
                  fontSize: 22,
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
                    fontSize: 18,
                    color:'black'
                  })
                }
              >
                CHOOSE YOUR MEMBERSHIP PLAN
              </Text>
              <View style={{ marginTop: 10 }}>
                {subscriptions.map((subscription, index) => {
                  const owned = purchaseHistory.find(
                    (s) => s?.productId === subscription.productId
                  );
                  console.log("subscriptions", subscription?.productId);
                  return (
                    <View style={styles.box} key={index}>
                      {subscription?.introductoryPriceSubscriptionPeriodIOS && (
                        <>
                          <Text style={styles.specialTag}>SPECIAL OFFER</Text>
                        </>
                      )}
                      <View
                        style={{
                          flex: 1,
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginTop: 10,
                        }}
                      >
                        {
                          <Text
                            style={{
                              paddingBottom: 10,
                              fontWeight: "bold",
                              fontSize: 18,
                              textTransform: "uppercase",
                            }}
                          >
                            {subscription?.title}
                          </Text>
                        }
                        <Text
                          style={{
                            paddingBottom: 20,
                            fontWeight: "bold",
                            fontSize: 18,
                          }}
                        >
                          {subscription?.localizedPrice}
                        </Text>
                      </View>

                      {subscription.productId === "monthly_plan" ? (
                        <Text style={{ paddingBottom: 20 }}>
                          For the price of a cup of coffee each month, you'll
                          have full premium access to the LEO LAW Search and
                          Seizure App.
                        </Text>
                      ) : (
                        <Text style={{ paddingBottom: 20 }}>
                          Get two months for free when you sign up for annual
                          premium access to the LEO LAW Search and Seizure App.
                        </Text>
                      )}
                      {owned && (
                        <Text style={{ textAlign: "center", marginBottom: 10 }}>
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
                          <Text style={styles.buttonText}>Continue to App</Text>
                        </TouchableOpacity>
                      )}
                      {loading && <ActivityIndicator size="large" />}
                      {!loading && !owned && isIos && (
                        <TouchableOpacity
                          style={styles.button}
                          onPress={() => {
                            setLoading(true);
                            handleBuySubscription(subscription.productId);
                          }}
                        >
                          <Text style={styles.buttonText}>Subscribe</Text>
                        </TouchableOpacity>
                      )}
                    </View>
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
                      setWebUrl("https://www.usleolaw.com/in/privacy-policy/");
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
                <Text
                  style={{
                    paddingBottom: 10,
                    fontSize: 10,
                    marginTop: Util.getHeight(2),
                    textAlign: "center",
                    alignSelf: "center",
                  }}
                >
                  Payment will be charged to your iTunes account at confirmation
                  of purchase. Subscriptions will automatically renew unless
                  auto-renew is turned off at least 24 hours before the end of
                  current period. Your account will be charged according to your
                  plan for renewal within 24 hours prior to the end of the
                  current period. You can manage or turn off auto-renew in your
                  Apple ID account settings at any time after purchase.
                </Text>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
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
  },
});
