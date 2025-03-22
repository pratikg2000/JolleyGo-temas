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
import { Platform } from "react-native";
import { withIAPContext } from "react-native-iap";

const App = ({}) => {
 
  let persistor = persistStore(store);
  useEffect(() => {
   // requestUserPermission();
    // notificationListener();
  }, []);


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
