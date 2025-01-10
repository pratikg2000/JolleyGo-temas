import "react-native-gesture-handler";
import React, { useEffect,useRef } from "react";

import { Provider } from "react-redux";
import AppNavigationRoot from "./AppNavigationRoot";
import store from "./app/redux/store/store";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import {
  requestUserPermission,
  notificationListener,
} from "./app/helper/notificationServices";
import ForegroundHandler from "./app/helper/ForegroundHandler";
import { endConnection, flushFailedPurchasesCachedAsPendingAndroid, initConnection, withIAPContext } from "react-native-iap";
import { Platform } from "react-native";
const subscriptionSkus = Platform.select({
  ios: ["yearly_plan", "monthly_plan"],
  android: ["leo_law_app"],
});
const App = ({}) => {
    const purchaseUpdateSubscription = useRef(null);
    const purchaseErrorSubscription = useRef(null);
  let persistor = persistStore(store);
  useEffect(() => {
    requestUserPermission();
    // notificationListener();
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

    // const handleGetSubscriptions = async () => {
    //   try {
    //     setIsLoading(false);
    //     const data = await getSubscriptions({ skus: subscriptionSkus });
    //     console.log("Subscription data:", data);
    //     // setSubDetails(false);
    //   } catch (error) {
    //     console.error("Error in handleGetSubscriptions:", error);
    //   }
    // };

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
       // await handleGetSubscriptions();
      } catch (error) {
        console.error("Initialization error:", error);
      }
    };

    initialize();

    return cleanupSubscriptions;
  }, [subscriptionSkus]);

  return (
    <>
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          {/* <ForegroundHandler/> */}
          <AppNavigationRoot />
        </PersistGate>
      </Provider>
    </>
  );
};

export default withIAPContext(App);
