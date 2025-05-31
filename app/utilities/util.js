import axios from "axios";
import { create } from "apisauce";
import Toast from "react-native-simple-toast";
import NetInfo from "@react-native-community/netinfo";
//import Geolocation from '@react-native-community/geolocation';

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Dimensions,
  PixelRatio,
  Platform,
  PermissionsAndroid,
  Alert,
  StatusBar,
} from "react-native";
import { constants } from "../values/strings";
import moment from "moment";
//import 'moment/locale/hi'
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import Share from "react-native-share";
import { Imp } from "../BasicImport";
import { useSelector } from "react-redux";
import { Utils, utils } from "@react-native-firebase/app";
import { logout } from "../redux/slices/authSlice";

// GoogleSignin.configure({
//   webClientId:
//     '225091007404-rn83f58dja093t68thorq0a6g151emev.apps.googleusercontent.com',
//   offlineAccess: false,
//   forceCodeForRefreshToken: false,
// });

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scale = SCREEN_WIDTH / 320;

const Util = {
  normalize: (size) => {
    const newSize = size * scale;
    if (Platform.OS === "ios") {
      return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
    } else {
      return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
    }
  },
  commonDateFormate: (givenDate, Lang) => {
    if (givenDate) {
      const date = moment(givenDate);
      if (Lang == "hi") {
        //  return (date.locale('hi').format('ddd DD MMM YY'))
        return date.format("ll");
      } else {
        return date.format("ll");
        //return (date.locale('en').format('ddd DD MMM YY'))
      }
    }
  },

  timeDifference: (current, previous, Lang) => {
    var msPerMinute = 60 * 1000;
    var msPerHour = msPerMinute * 60;
    var msPerDay = msPerHour * 24;
    var msPerMonth = msPerDay * 30;
    var msPerYear = msPerDay * 365;
    var elapsed = current - previous;
    if (elapsed < msPerMinute) {
      return (
        Math.round(elapsed / 1000) +
        (Lang == "hi" ? " सेकंड पहले" : " seconds ago")
      );
    } else if (elapsed < msPerHour) {
      return (
        Math.round(elapsed / msPerMinute) +
        (Lang == "hi" ? " मिनट पहले" : " minutes ago")
      );
    } else if (elapsed < msPerDay) {
      return (
        Math.round(elapsed / msPerHour) +
        (Lang == "hi" ? " घंटे पहले" : " hours ago")
      );
    } else if (elapsed < msPerMonth) {
      return (
        Math.round(elapsed / msPerDay) +
        (Math.round(elapsed / msPerDay) == 1
          ? Lang == "hi"
            ? "दिन पहले"
            : " day ago"
          : Lang == "hi"
          ? " दिन पहले"
          : " days ago")
      );
    } else if (elapsed < msPerYear) {
      return (
        Math.round(elapsed / msPerMonth) +
        (Lang == "hi" ? " महीने पहले" : " months ago")
      );
    } else {
      return (
        Math.round(elapsed / msPerYear) +
        (Lang == "hi" ? " साल पहले" : " years ago")
      );
    }
  },

  getHeight: (percent) => {
    percent = !percent ? 100 : percent;
    return (Util.getWindowSize().height * percent) / 100;
  },

  getWidth: (percent) => {
    percent = !percent ? 100 : percent;
    return (Util.getWindowSize().width * percent) / 100;
  },

  getTotalHeight: () => {
    return Util.getWindowSize().height;
  },

  getTotalWidth: () => {
    return Util.getWindowSize().width;
  },

  getHeight1: (heightPercent) => {
    const screenHeight = Dimensions.get("window").height;
    const elemHeight = parseFloat(heightPercent);
    return PixelRatio.getPixelSizeForLayoutSize(
      (screenHeight * elemHeight) / 100
    );
  },

  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  },
  getWindowSize: () => Dimensions.get("window"),

  getStatusBarHeight: () => {
    return StatusBar.currentHeight;
  },

  getBottomBarHeight: () => {
    return useBottomTabBarHeight();
  },

  toastMessage: (
    message = "",
    duration = Toast.SHORT,
    gravity = Toast.CENTER
  ) => {
    Toast.showWithGravity(message, duration, gravity);
  },

  isNetAvailable: async () => {
    let isNetConnected = false;
    await NetInfo.fetch().then((state) => {
      try {
        if (state.isConnected) {
          isNetConnected = true;
        } else {
          Util.toastMessage(variableStrings.checkNetInfoMessage);
        }
      } catch (err) {}
    });
    //  console.log('isNetConnected >>>>>>>>> ', isNetConnected);
    return isNetConnected;
  },

  alertModal: (
    title = "",
    message = "",
    onPress,
    cancelable = true,
    cancel = "Cancel",
    ok = "OK"
  ) => {
    Alert.alert(
      title,
      message,
      [
        cancel ? { text: cancel, onPress: () => {}, style: "cancel" } : null,
        { text: ok, onPress: onPress },
      ],
      { cancelable: cancelable }
    );
  },

  getItem: async (STORAGE_KEY) => {
    try {
      const item = await AsyncStorage.getItem(STORAGE_KEY);
      //  console.log('get item :-', STORAGE_KEY, ' >>>>>>>> ', item);
      if (item !== null) {
        return item;
      } else {
        return "";
      }
    } catch (e) {
      console.log("Failed to fetch the data from storage", STORAGE_KEY);
    }
  },

  deleteItem: async (STORAGE_KEY) => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      // console.log('clear the async storage.', STORAGE_KEY)
    } catch (e) {
      console.log("Failed to clear the async storage.", STORAGE_KEY);
    }
  },

  deleteAllItem: async () => {
    try {
      await AsyncStorage.clear();
      // console.log('clear the async storage.')
    } catch (e) {
      console.log("Failed to clear all the async storage.");
    }
  },

  setItem: async (STORAGE_KEY, STORAGE_VALUE) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, STORAGE_VALUE);
      // console.log('save the data to the storage', STORAGE_KEY)
    } catch (e) {
      console.log("Failed to save the data to the storage", STORAGE_KEY);
    }
  },
  setTokens: async (STORAGE_VALUE) => {
    try {
      await AsyncStorage.setItem("token", STORAGE_VALUE);
      console.log("Saved token successfully");
    } catch (e) {
      console.log("Failed to save the data to the storage");
    }
  },

  // getTokens: async () => {
  //   try {
  //     const token = await AsyncStorage.getItem("token");
  //     console.log("token", token);
  //     return token;
  //   } catch (error) {
  //     console.error("Error getting token:", error);
  //     return null;
  //   }
  // },

  // getToken: async () => {
  //   var token = "";
  //   var authToken = await Util.getItem("authToken");
  //   if (authToken && authToken != undefined && authToken != "") {
  //     authToken = JSON.parse(authToken);
  //     token = authToken;
  //   }
  //   return token;
  // },

  getTokens: async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      if (token !== null) {
        console.log("Token retrieved:", token);
        return token;
      } else {
        console.log("No token found");
        return null;
      }
    } catch (error) {
      console.error("Error retrieving token:", error);
      return null;
    }
  },

  setFcmTokens: async (STORAGE_VALUE) => {
    try {
      await AsyncStorage.setItem("fcmtoken", STORAGE_VALUE);
      // console.log('save the data to the storage', STORAGE_KEY)
    } catch (e) {
      console.log("Failed to save the data to the storage", STORAGE_KEY);
    }
  },

  getFcmTokens: async () => {
    try {
      console.log("Get Item : :  ", await AsyncStorage.getItem("fcmtoken"));
      const authToken = await AsyncStorage.getItem("fcmtoken");
      return authToken;
    } catch (error) {
      console.log(error);
    }
  },

  getUserId: async () => {
    var userId = "";
    var user = await Util.getItem("userDetail");
    if (user && user != undefined && user != "") {
      userId = JSON.parse(user).id;
    }
    return userId;
  },

  getFirebaseToken: async () => {
    // const firebaseConfig = {
    //   apiKey: 'AIzaSyCFrMmv2MsM6sX7oTHfFSTmHCp-IoA1CTg',
    //   authDomain: 'academeet-9aeab.firebaseapp.com',
    //   databaseURL: 'https://academeet-9aeab.firebaseio.com',
    //   projectId: 'academeet-9aeab',
    //   storageBucket: 'academeet-9aeab.appspot.com',
    //   messagingSenderId: '437338366757',
    //   appId: '1:437338366757:ios:b17a5357a5ce63fddb70cc',
    //   // measurementId: 'G-8GSGZQ44ST',
    // };
    // firebase.initializeApp(firebaseConfig);
    let fcmToken = await Util.getItem("fcmToken");
    if (!fcmToken) {
      alert("SDFsdlfhsdjkfhgsdj");
      fcmToken = await firebase.messaging().getToken();
      if (fcmToken) {
        Util.setItem("fcmToken", fcmToken);
      }
    }
    console.log("Firebase token => ", fcmToken);
    return fcmToken;
  },

  callApiPost: async (url, collection, callback, multipart = false) => {
    callApi(url, collection, callback, multipart);
  },

  callApiGet: async (url, collection, callback, multipart = false) => {
    callApi(url, collection, callback, multipart, false);
  },

  getLatLong: async (locationCallback) => {
    var latlong = "";
    if (Platform.OS === "ios") {
      latlong = await Util.callLocation(locationCallback);
    } else {
      async function requestLocationPermission() {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
            {
              title: "Location Access Required",
              message: "This App needs to Access your location",
            }
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            console.log("latlong In");

            latlong = await Util.callLocation(locationCallback);
            console.log(latlong);
          } else {
            Util.toastMessage("Please allow this app to access your location.");
          }
        } catch (err) {
          console.warn(err);
        }
      }
      requestLocationPermission();
    }
    return latlong;
  },

  getAddress: async (lat, long) => {
    var temp = "";
    await fetch(
      "https://maps.googleapis.com/maps/api/geocode/json?address=" +
        lat +
        "," +
        long +
        "&key=" +
        "AIzaSyAlhHYe8eyrwHFvawVVlMZVD71-kmrXxF0"
    )
      .then((response) => response.json())
      .then((responseJson) => {
        if (responseJson.status) {
          if (responseJson.results[0]) {
            var add = responseJson.results[0].formatted_address;
            var value = add.split(",");
            count = value.length;
            temp = value[count - 3];
          }
        }
      });
    return temp;
  },

  getLatLongFromAddress: async (address) => {
    var latlong;
    const url =
      `https://geocoder.api.here.com/6.2/geocode.json?app_id=nRPKrHJDMNfNBrXACw8h&app_code=otcOxX6BALyyz77u1gn6KQ&searchtext=` +
      address;
    await fetch(url)
      .then((res) => res.json())
      .then((response) => {
        latlong = response.Response.View[0].Result[0].Location.DisplayPosition;
        let lat = latlong.Latitude;
        let long = latlong.Longitude;
      })
      .catch((e) => {
        console.log("Error in get lat long", e);
      });
    return latlong;
  },

  getCurrentAddress: async () => {
    let myAddress = "";

    // Geocoder.init('AIzaSyADaI6ncJ0apMKMeSnThWP7mHkf7rBEDMc');
    // async function requestLocationPermission() {
    //   try {

    //       Geolocation.getCurrentPosition(
    //         position => {
    //           const latlong = position.coords;

    //           myAddress = getAddress(latlong.latitude, latlong.longitude);
    //         },
    //         error => {},
    //         {enableHighAccuracy: true, timeout: 5000, maximumAge: 10000},
    //       );
    //     // const granted = await PermissionsAndroid.request(
    //     //   PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    //     //   PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,

    //     //   {
    //     //     title: 'Location Access Required',
    //     //     message: 'This App needs to Access your location',
    //     //   },
    //     // );
    //     // if (granted === PermissionsAndroid.RESULTS.GRANTED) {

    //     // } else {
    //     //   Util.toastMessage('Please allow this app to access your location.');
    //     // }
    //   } catch (err) {
    //     console.warn(err);
    //   }
    // }
    // requestLocationPermission();

    return myAddress;
  },

  // getAddress: async (lat, long) => {
  //   var temp = '';
  //   await fetch(
  //     'https://maps.googleapis.com/maps/api/geocode/json?address=' +
  //       lat +
  //       ',' +
  //       long +
  //       '&key=' +
  //       'AIzaSyADaI6ncJ0apMKMeSnThWP7mHkf7rBEDMc',
  //   )
  //     .then(response => response.json())
  //     .then(responseJson => {
  //       if (responseJson.status) {
  //         temp = responseJson.results[0].formatted_address;
  //         console.log(temp);
  //       }
  //     });
  //   return temp;
  // },

  compareTime: async (sTime, eTime) => {
    let returnValue = false;
    var endTime = moment(eTime, "DD/MM/yyyy hh:mm A").format(
      "DD/MM/yyyy hh:mm A"
    );
    var startTime = moment(sTime, "DD/MM/yyyy hh:mm A").format(
      "DD/MM/yyyy hh:mm A"
    );
    startTime = moment(startTime, "DD/MM/yyyy HH:mm a");
    endTime = moment(endTime, "DD/MM/yyyy HH:mm a");
    let duration = Date.parse(endTime) - Date.parse(startTime);
    if (duration > 0) {
      returnValue = true;
    }
    return returnValue;
  },

  isEndTimeBig: (start, end) => {
    let sTime = moment("2021-02-25 " + start, "yyyy-MM-DD hh:mm A");
    let eTime = moment("2021-02-25 " + end, "yyyy-MM-DD hh:mm A");
    return sTime.isBefore(eTime);
  },

  getDate: (value, format, givenFormat = "DD/MM/yyyy") => {
    return moment(value, givenFormat).format(format);
  },

  callLocation: async (locationCallback) => {
    var latlong = "";
    // Geolocation.getCurrentPosition(
    //   async position => {
    //     latlong = position.coords;
    //     const currentLongitude = JSON.stringify(latlong.longitude);
    //     const currentLatitude = JSON.stringify(latlong.latitude);
    //     global.currentLongitude = currentLongitude;
    //     global.currentLatitude = currentLatitude;
    //     console.log('callLocation', currentLongitude);

    //     let address = await Util.getAddress(
    //       global.currentLatitude,
    //       global.currentLongitude,
    //     );
    //     console.log('Address : ', address);

    //     locationCallback(
    //       address,
    //       global.currentLatitude,
    //       global.currentLongitude,
    //     );
    //   },
    //   error => {},
    //   {enableHighAccuracy: true, timeout: 5000, maximumAge: 10000},
    // );
    // await Geolocation.watchPosition((position) => {
    //   latlong = position.coords;
    //   const currentLongitude = JSON.stringify(latlong.longitude);
    //   const currentLatitude = JSON.stringify(latlong.latitude);
    //   global.currentLongitude = currentLongitude;
    //   global.currentLatitude = currentLatitude;
    // });
    return latlong;
  },

  searchFilterFunction: async (text, data) => {
    const tempData = data.filter((item) => {
      const itemData = `${String(item).toUpperCase()}${item}`;
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    return tempData;
  },

  getNumber: (value, point = 2) => {
    let str = 0;
    str = Number(value);
    str = str.toString().replace(/[^0-9.]+/g, "");
    str = Number(str).toFixed(point);
    return str;
  },

  kmToMile: (value) => {
    return parseFloat(value) / 1.609;
  },

  mileToKm: (value) => {
    return parseFloat(value) * 1.609;
  },

  getOnlyNumber: (value) => {
    return value.replace(/[-+ #*;,.<>\{\}\[\]\\\/]/gi, "");
  },

  formatMoney: (value) => {
    return new Intl.NumberFormat("en-IN").format(Imp.Util.getOnlyNumber(value));
  },

  roundValue: (value, precision = 2) => {
    return Number(value).toFixed(precision);
  },

  getOnlyString: (value) => {
    return value.replace(/[^A-Za-z]+/g, "");
  },

  removeWhiteSpace: (value) => {
    return value.replace(/\s/g, "");
  },

  getOnlySpecialCharacters: (value) => {
    return value.replace(/[^A-Za-z0-9]+/g, "");
  },

  checkSpecialCharacters: (value) => {
    var returnValue = false;
    var format = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
    if (format.test(value)) {
      returnValue = true;
    }
    return returnValue;
  },

  checkOnlySpecialCharacters: (value) => {
    var returnValue = false;
    var format = /^[^a-zA-Z0-9]+$/;
    if (format.test(value)) {
      returnValue = true;
    }
    return returnValue;
  },

  decodeHTMLEntities: (text) => {
    const entities = {
      "&#8217;": "’", // Add more entities as needed
      // Add other HTML entities and their corresponding characters here
    };
    return text?.replace(/&#?\w+;/g, (match) => entities[match] || match);
  },

  isJsonArray: (value) => {
    var temp = false;
    if (typeof value.length != "undefined") {
      temp = true;
    }
    return temp;
  },

  jsonParse: (value) => {
    temp = value;
    try {
      temp = JSON.parse(temp);
    } catch (e) {
      console.log("Failed to parse >>> ", value);
    }
    return temp;
  },

  firstLaterCapitalize: (value) => {
    if (typeof value !== "string") return "";
    return value.charAt(0).toUpperCase() + value.slice(1);
  },

  // logout api call ho rhi he
  call_Post_by_URI_Login: async (
    uri,
    collection,
    callback,
    type,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      let URL;
      URL = constants.URL;
      var url = URL + uri;
      console.log("url :  ", url);
      var token = "Bearer " + (await Util.getTokens());
      var typeValue = "application/json";
      console.log("token in method =====> ", token);

      if (type == "multipart") {
        typeValue = "multipart/form-data";
      }
      console.log(
        "post =====> ",
        url + " " + JSON.stringify(collection) + " " + typeValue
      );
      if (token !== "") {
        console.log("calling"); // Log By Mohit
        callApi_post(url, collection, token, typeValue)
          .then(async (res) => {
            console.log("recived RESPONSE 2", callback); // Log By Mohit
            console.log("post response =====> ", JSON.stringify(res));
            if (callback) {
              callback(res.data, (status = true));
            }
          })
          .catch(function (error) {
            console.log("error from axios", error); // Log By Mohit
            console.log("first", error?.response?.status);

            // console.log('post error =====> ', JSON.stringify(error.response));
            if (error?.response?.status == 401) {
              console.log(error);

              // Util.toastMessage("111", error?.response?.data?.error);
              callback(error?.response?.data?.message, (status = false));

              console.log("Not Found");
            } else if (error?.response?.status == 422) {
              console.log("Not Found 422");
              // Util.toastMessage("1111111", error?.response?.data?.error);
              callback(error?.response?.data?.message, (status = false));
            }
          });
      } else {
        callApi_postNoToken(url, collection, typeValue)
          .then((res) => {
            console.log("post response =====> ", JSON.stringify(res.data));
            if (callback) {
              callback(res.data);
            }
          })
          .catch(function (error) {
            console.log("first", error.response);
            if (error.response !== undefined) {
              console.log("post error =====> ", JSON.stringify(error.response));
              if (error.response.status == 401) {
              } else {
                callback(error.response.data);
              }
            } else {
              callback(error.response);
            }
          });
      }
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  //LogOut api
  call_Post_by_URI: async (uri, collection, callback, type, navigation) => {
    if (await Util.isNetAvailable()) {
      let URL;
      URL = constants.URL;
      var url = URL + uri;
      console.log("url :  ", url);
      var token = "Bearer " + (await Util.getTokens());
      var typeValue = "application/json";
      console.log("token in method =====> ", token);

      if (type == "multipart") {
        typeValue = "multipart/form-data";
      }
      console.log(
        "post =====> ",
        url + " " + JSON.stringify(collection) + " " + typeValue
      );
      if (token !== "") {
        console.log("calling"); // Log By Mohit
        callApi_post(url, collection, token, typeValue)
          .then(async (res) => {
            console.log("recived RESPONSE 2", callback); // Log By Mohit
            console.log("post response =====> ", JSON.stringify(res));
            if (callback) {
              callback(res.data, (status = true));
            }
          })
          .catch(function (error) {
            console.log("error from axios", error); // Log By Mohit
            console.log("first", error?.response?.status);

            // console.log('post error =====> ', JSON.stringify(error.response));
            if (error?.response?.status == 401) {
              console.log(error);

              // Util.toastMessage("111", error?.response?.data?.error);
              callback(error?.response?.data?.message, (status = false));

              console.log("Not Found");
            } else if (error?.response?.status == 422) {
              console.log("Not Found 422");
              // Util.toastMessage("1111111", error?.response?.data?.error);
              callback(error?.response?.data?.message, (status = false));
            }
          });
      } else {
        callApi_postNoToken(url, collection, typeValue)
          .then((res) => {
            console.log("post response =====> ", JSON.stringify(res.data));
            if (callback) {
              callback(res.data);
            }
          })
          .catch(function (error) {
            console.log("first", error.response);
            if (error.response !== undefined) {
              console.log("post error =====> ", JSON.stringify(error.response));
              if (error.response.status == 401) {
              } else {
                callback(error.response.data);
              }
            } else {
              callback(error.response);
            }
          });
      }
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  // Update password both supervisor and manager
  call_Post_By_Update_Password: async (
    uri,
    collection,
    callback,
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      let URL = constants.URL;
      const url = URL + uri;

      const token = "Bearer " + (await Util.getTokens());
      console.log("Token retrieved: ", token);
      // console.log("Request Type: application/json");
      const type = "application/json";
      console.log("Post request details: ", url, JSON.stringify(collection));

      if (token) {
        callApi_post(url, collection, token, type)
          .then((res) => {
            console.log("Response from API: ", JSON.stringify(res.data));
            if (callback) {
              callback(res.data, true);
            } else {
              console.log("Error: callback is not a function");
            }
          })
          .catch(async (error) => {
            if (error.response) {
              console.log(
                "API Error Response: ",
                JSON.stringify(error.response)
              );
              if (error.response.status === 401) {
                await AsyncStorage.removeItem("token");
                dispatch(logout());
                Util.toastMessage("Session expired. Please login again.");
                navigation.reset({
                  index: 0,
                  routes: [{ name: "Login" }],
                });
                console.log("Unauthorized error: Token may have expired.");
              } else {
                callback(error.response);
              }
            }
          });
      } else {
        console.log("Token is empty, unable to make the request.");
      }
    } else {
      console.log("Network unavailable.");
    }
  },

  // Update profile both supervisor and manager
  call_Post_By_Update_Profile: async (
    uri,
    collection,
    callback,
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      let URL = constants.URL;
      const url = URL + uri;

      const token = "Bearer " + (await Util.getTokens());
      console.log("Token retrieved: ", token);
      // console.log("Request Type: application/json");
      const type = "application/json";
      console.log("Post request details: ", url, JSON.stringify(collection));

      if (token) {
        callApi_post(url, collection, token, type)
          .then((res) => {
            console.log("Response from API: ", JSON.stringify(res.data));
            if (callback) {
              callback(res.data, true);
            } else {
              console.log("Error: callback is not a function");
            }
          })
          .catch(async (error) => {
            if (error.response) {
              console.log(
                "API Error Response: ",
                JSON.stringify(error.response)
              );
              if (error.response.status === 401) {
                await AsyncStorage.removeItem("token");
                dispatch(logout());
                Util.toastMessage("Session expired. Please login again.");
                navigation.reset({
                  index: 0,
                  routes: [{ name: "Login" }],
                });
                console.log("Unauthorized error: Token may have expired.");
              } else {
                callback(error.response);
              }
            }
          });
      } else {
        console.log("Token is empty, unable to make the request.");
      }
    } else {
      console.log("Network unavailable.");
    }
  },

  // select outlet by manager and supervisor
  call_Get_by_URI_Outlet: async (
    uri,
    callback = () => {},
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      const URL = constants.URL;
      const url = URL + uri;
      console.log("GET url: ", url);

      const token = "Bearer " + (await Util.getTokens());
      console.log("GET token: ", token);

      if (token !== "Bearer null" && token !== "Bearer undefined") {
        console.log("Calling GET via callApi_get");

        callApi_get(url, token)
          .then(async (res) => {
            console.log("GET response =====> ", JSON.stringify(res.data));
            callback(res.data, true);
          })
          .catch(async (error) => {
            const status = error?.response?.status;
            console.log("GET error =====> ", status);

            if (
              status === 401 ||
              error?.response?.data?.message === "Unauthenticated"
            ) {
              console.log("401 detected — logging out...");

              // Util.toastMessage("Session expired. Please login again.");
              await AsyncStorage.removeItem("token");
              dispatch(logout());
              navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
              });
            } else {
              callback(
                error?.response?.data?.message || "Something went wrong"
              );
            }
          });
      } else {
        callback("Authentication token missing");
      }
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  // get list for manager side on home page
  call_Get_by_URI: async (uri, callback = () => {}, dispatch, navigation) => {
    if (await Util.isNetAvailable()) {
      const URL = constants.URL;
      const url = URL + uri;
      console.log("GET url: ", url);

      const token = "Bearer " + (await Util.getTokens());
      console.log("GET token: ", token);

      if (token !== "Bearer null" && token !== "Bearer undefined") {
        console.log("Calling GET via callApi_get");

        callApi_get(url, token)
          .then(async (res) => {
            console.log("GET response =====> ", JSON.stringify(res.data));
            callback(res.data, true);
          })
          .catch(async (error) => {
            const status = error?.response?.status;
            console.log("GET error =====> ", status);

            if (
              status === 401 ||
              error?.response?.data?.message === "Unauthenticated"
            ) {
              console.log("401 detected — logging out...");

              Util.toastMessage("Session expired. Please login again.");
              await AsyncStorage.removeItem("token");
              dispatch(logout());
              navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
              });
            } else {
              callback(
                error?.response?.data?.message || "Something went wrong"
              );
            }
          });
      } else {
        callback("Authentication token missing");
      }
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  // get list for the supervisor on the home page
  call_Get_Activity_list: async (
    uri,
    callback = () => {},
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      const URL = constants.URL;
      const url = URL + uri;
      const token = "Bearer " + (await Util.getTokens());

      if (token !== "Bearer null" && token !== "Bearer undefined") {
        console.log("Calling GET via callApi_get");

        callApi_get(url, token)
          .then(async (res) => {
            console.log("GET response =====> ", JSON.stringify(res.data));
            callback(res.data, true);
            // dispatch(logout());
            // await AsyncStorage.removeItem("token");
          })
          .catch(async (error) => {
            const status = error?.response?.status;
            console.log("GET error =====> ", status);

            if (
              status === 401 ||
              error?.response?.data?.message === "Unauthenticated"
            ) {
              console.log("401 detected — logging out...");

              dispatch(logout());
              await AsyncStorage.removeItem("token");
              Util.toastMessage("Session expired. Please login again.");
              navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
              });
            } else {
              callback(
                error?.response?.data?.message || "Something went wrong"
              );
            }
          });
      } else {
        callback("Authentication token missing");
      }
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  // when task assinged then complete task with upload image by manger
  call_Get_by_URI_Task: async (
    uri,
    collection,
    callback,
    type,
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      let URL = constants.URL;
      var url = URL + uri;

      var token = "Bearer " + (await Util.getTokens());
      console.log("Token retrieved: ", token);

      var typeValue = "multipart/form-data";
      console.log("Request Type: ", typeValue);

      console.log(
        "Post request details: ",
        url + " " + JSON.stringify(collection)
      );

      if (token !== "") {
        if (type === "multipart") {
          let formData = new FormData();

          collection._parts.forEach((part) => {
            formData.append(part[0], part[1]);
          });

          console.log("FormData being sent: ", formData);

          callApi_post(url, formData, token)
            .then((res) => {
              console.log("Response from API: ", JSON.stringify(res.data));

              if (callback) {
                callback(res.data, true);
              } else {
                console.log("Error: callback is not a function");
              }
            })
            .catch(async function (error) {
              if (error.response !== undefined) {
                console.log(
                  "API Error Response: ",
                  JSON.stringify(error.response)
                );
                if (error.response.status === 401) {
                  await AsyncStorage.removeItem("token");
                  dispatch(logout());
                  Util.toastMessage("Session expired. Please login again.");

                  navigation.reset({
                    index: 0,
                    routes: [{ name: "Login" }],
                  });
                  console.log("Unauthorized error: Token may have expired.");
                } else {
                  callback(error.response);
                }
              }
            });
        } else {
          callApi_post(url, collection, token, typeValue)
            .then((res) => {
              console.log("Response from API: ", JSON.stringify(res.data));

              if (callback) {
                callback(res.data, true);
              } else {
                console.log("Error: callback is not a function");
              }
            })
            .catch(function (error) {
              if (error.response !== undefined) {
                console.log(
                  "API Error Response: ",
                  JSON.stringify(error.response)
                );
                if (error.response.status === 401) {
                  console.log("Unauthorized error: Token may have expired.");
                } else {
                  callback(error.response);
                }
              }
            });
        }
      } else {
        console.log("Token is empty, unable to make the request.");
      }
    } else {
      console.log("Network unavailable.");
    }
  },

  // manager will redo image upload
  call_Post_By_Redo_Activity: async (
    uri,
    collection,
    callback,
    type,
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      let URL = constants.URL;
      var url = URL + uri;

      var token = "Bearer " + (await Util.getTokens());
      console.log("Token retrieved: ", token);

      var typeValue = "multipart/form-data";
      console.log("Request Type: ", typeValue);

      console.log(
        "Post request details: ",
        url + " " + JSON.stringify(collection)
      );

      if (token !== "") {
        if (type === "multipart") {
          let formData = new FormData();

          collection._parts.forEach((part) => {
            formData.append(part[0], part[1]);
          });

          console.log("FormData being sent: ", formData);

          callApi_post(url, formData, token)
            .then((res) => {
              console.log("Response from API: ", JSON.stringify(res.data));

              if (callback) {
                callback(res.data, true);
              } else {
                console.log("Error: callback is not a function");
              }
            })
            .catch(async function (error) {
              if (error.response !== undefined) {
                console.log(
                  "API Error Response: ",
                  JSON.stringify(error.response)
                );
                if (error.response.status === 401) {
                  await AsyncStorage.removeItem("token");
                  dispatch(logout());
                  Util.toastMessage("Session expired. Please login again.");
                  navigation.reset({
                    index: 0,
                    routes: [{ name: "Login" }],
                  });
                  console.log("Unauthorized error: Token may have expired.");
                } else {
                  callback(error.response);
                }
              }
            });
        } else {
          callApi_post(url, collection, token, typeValue)
            .then((res) => {
              console.log("Response from API: ", JSON.stringify(res.data));

              if (callback) {
                callback(res.data, true);
              } else {
                console.log("Error: callback is not a function");
              }
            })
            .catch(async function (error) {
              if (error.response !== undefined) {
                console.log(
                  "API Error Response: ",
                  JSON.stringify(error.response)
                );
                if (error.response.status === 401) {
                  await AsyncStorage.removeItem("token");
                  dispatch(logout());
                  Util.toastMessage("Session expired. Please login again.");

                  navigation.reset({
                    index: 0,
                    routes: [{ name: "Login" }],
                  });
                  console.log("Unauthorized error: Token may have expired.");
                } else {
                  callback(error.response);
                }
              }
            });
        }
      } else {
        console.log("Token is empty, unable to make the request.");
      }
    } else {
      console.log("Network unavailable.");
    }
  },

  // this is for the compelet the task and view only
  call_Get_by_Task_View: async (
    uri,
    callback = () => {},
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      const URL = constants.URL;
      const url = URL + uri;
      console.log("GET url: ", url);

      const token = "Bearer " + (await Util.getTokens());
      console.log("GET token: ", token);
      if (token !== "Bearer null" && token !== "Bearer undefined") {
        console.log("Calling GET via callApi_get");

        callApi_get(url, token)
          .then(async (res) => {
            console.log("GET response =====> ", JSON.stringify(res.data));
            callback(res.data, true);
          })
          .catch(async (error) => {
            console.log("GET error =====> ", error?.response?.status);
            if (error?.response?.status === 401) {
              await AsyncStorage.removeItem("token");
              dispatch(logout());
              Util.toastMessage("Session expired. Please login again.");
              navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
              });

              Util.toastMessage(
                error?.response?.data?.message || "Unauthorized"
              );
              callback(error?.response?.data?.message, false);
            } else {
              callback(
                error?.response?.data?.message || "Something went wrong",
                false
              );
            }
          });
      } else {
        callback("Authentication token missing", false);
      }
    } else {
      callback(variableStrings.checkNetInfoMessage, false);
    }
  },

  // supervisor task view when manager will complete then jb ye redo and review
  call_Post_By_Activity_Status: async (
    uri,
    collection,
    callback,
    type,
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      let URL = constants.URL;
      var url = URL + uri;

      var token = "Bearer " + (await Util.getTokens());
      console.log("Token retrieved: ", token);

      var typeValue = "multipart/form-data";
      console.log("Request Type: ", typeValue);

      console.log(
        "Post request details: ",
        url + " " + JSON.stringify(collection)
      );

      if (token !== "") {
        if (type === "multipart") {
          let formData = new FormData();

          collection._parts.forEach((part) => {
            formData.append(part[0], part[1]);
          });

          console.log("FormData being sent: ", formData);

          callApi_post(url, formData, token)
            .then((res) => {
              console.log("Response from API: ", JSON.stringify(res.data));

              if (callback) {
                callback(res.data, true);
              } else {
                console.log("Error: callback is not a function");
              }
            })
            .catch(async function (error) {
              if (error.response !== undefined) {
                console.log(
                  "API Error Response: ",
                  JSON.stringify(error.response)
                );
                if (error.response.status === 401) {
                  console.log("Unauthorized error: Token may have expired.");
                  await AsyncStorage.removeItem("token");
                  dispatch(logout());
                  Util.toastMessage("Session expired. Please login again.");
                  navigation.reset({
                    index: 0,
                    routes: [{ name: "Login" }],
                  });
                } else {
                  callback(error.response);
                }
              }
            });
        } else {
          callApi_post(url, collection, token, typeValue)
            .then((res) => {
              console.log("Response from API: ", JSON.stringify(res.data));

              if (callback) {
                callback(res.data, true);
              } else {
                console.log("Error: callback is not a function");
              }
            })
            .catch(async function (error) {
              if (error.response !== undefined) {
                console.log(
                  "API Error Response: ",
                  JSON.stringify(error.response)
                );
                if (error.response.status === 401) {
                  await AsyncStorage.removeItem("token");
                  dispatch(logout());
                  Util.toastMessage("Session expired. Please login again.");
                  navigation.reset({
                    index: 0,
                    routes: [{ name: "Login" }],
                  });
                  console.log("Unauthorized error: Token may have expired.");
                } else {
                  callback(error.response);
                }
              }
            });
        }
      } else {
        console.log("Token is empty, unable to make the request.");
      }
    } else {
      console.log("Network unavailable.");
    }
  },

  // Update remark from manager side
  Call_Post_Update_Activity: async (
    uri,
    collection,
    callback,
    dispatch,
    navigation
  ) => {
    if (await Util.isNetAvailable()) {
      const URL = constants.URL;
      const url = URL + uri;

      const token = "Bearer " + (await Util.getTokens());
      const typeValue = "application/json";

      console.log("Token:", token);
      console.log("Request Type:", typeValue);
      console.log("API URL:", url);
      console.log("Payload Object:", collection);

      if (token) {
        try {
          const res = await callApi_post(url, collection, token, typeValue);

          console.log("API Response:", JSON.stringify(res.data));

          if (typeof callback === "function") {
            callback(res.data, true);
          }
        } catch (error) {
          console.log("API Error:", error?.response?.data || error.message);
          if (error.response?.status === 401) {
            console.log("Unauthorized - Token expired?");

            await AsyncStorage.removeItem("token");
            dispatch(logout());
            Util.toastMessage("Session expired. Please login again.");
            navigation.reset({
              index: 0,
              routes: [{ name: "Login" }],
            });
          }

          if (typeof callback === "function") {
            callback(
              error.response?.data || { message: "Unknown error" },
              false
            );
          }
        }
      } else {
        console.log("No token found.");
      }
    } else {
      console.log("Network unavailable.");

      if (typeof callback === "function") {
        callback({ message: "No Internet connection" }, false);
      }
    }
  },

  call_Post_by_URISocial: async (uri, collection, callback, type) => {
    if (await Util.isNetAvailable()) {
      let URL;
      URL = constants.URL;
      var url = URL + uri;
      var token = "Bearer " + (await Util.getTokens());
      var typeValue = "application/json";
      console.log("token in method =====> ", token);

      if (type == "multipart") {
        typeValue = "multipart/form-data";
      }
      console.log(
        "post =====> ",
        url + " " + JSON.stringify(collection) + " " + typeValue
      );
      if (token !== "") {
        callApi_post(url, collection, token, typeValue)
          .then((res) => {
            //   console.log('URISocial response =====> ', JSON.stringify(res.data));
            if (callback) {
              callback(res.data, (status = true));
            }
          })
          .catch(function (error) {
            if (error.response !== undefined) {
              console.log(
                "URISocial error =====> ",
                JSON.stringify(error.response)
              );
              if (error.response.status == 401) {
              } else {
                callback(error.response);
              }
            }
          });
      } else {
        callApi_postNoToken(url, collection, typeValue)
          .then((res) => {
            // console.log('URISocial response =====> ', JSON.stringify(res.data));
            if (callback) {
              callback(res.data, (status = true));
            }
          })
          .catch(function (error) {
            if (error.response !== undefined) {
              console.log(
                "URISocial error =====> ",
                JSON.stringify(error.response)
              );
              if (error.response.status == 401) {
              } else {
                callback(error.response.data);
              }
            } else {
              callback(error.response);
            }
          });
      }
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  call_get_with_uri_param: async (uri_with_param, callback) => {
    if (await Util.isNetAvailable()) {
      let URL;
      URL = constants.URL;
      let url = URL + uri_with_param;
      var token = "Bearer " + (await Util.getTokens());
      console.log("get =====> ", url, token);
      //  console.log('get =====> token', token);
      callApi_get(url, token)
        .then((res) => {
          if (callback) {
            // console.log('get response =====> ', JSON.stringify(res.data));

            callback(res.data, (status = true));
          }
        })
        .catch(function (error) {
          console.log("first", error);
          if (error.response !== undefined) {
            console.log(
              "get error =====>5555 ",
              JSON.stringify(error.response)
            );
            if (error.response.status == 401) {
            } else {
              callback(error.response.data, (status = false));
            }
          }
        });
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  call_Put_by_URI: async (uri, collection, callback, type) => {
    if (await Util.isNetAvailable()) {
      let URL;
      URL = constants.URL;
      var url = URL + uri;
      var token = "Bearer " + (await Util.getTokens());
      var typeValue = "application/json";
      // console.log('token in method =====> ', token);

      if (type == "multipart") {
        typeValue = "multipart/form-data";
      }
      console.log(
        "put =====> ",
        url + " " + JSON.stringify(collection) + " " + typeValue
      );
      callApi_put(url, collection, token, typeValue)
        .then((res) => {
          //   console.log('post response =====> ', JSON.stringify(res.data));
          if (callback) {
            callback(res.data, (status = true));
          }
        })
        .catch(function (error) {
          if (error.response !== undefined) {
            //   console.log('put error =====> ', JSON.stringify(error.response));
            if (error.response.status == 401) {
            } else {
              callback(error.response, (status = false));
            }
          }
        });
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  call_Delete_by_URI: async (uri, callback, type, collection = {}) => {
    if (await Util.isNetAvailable()) {
      let URL;
      URL = constants.URL;
      var url = URL + uri;
      var token = "Bearer " + (await Util.getTokens());
      var typeValue = "application/json";
      // console.log('token in method =====> ', token);

      if (type === "multipart") {
        typeValue = "multipart/form-data";
      }
      //console.log('delete =====> ', url + ' ' + ' ' + typeValue);
      callApi_delete(url, token, typeValue, collection)
        .then((res) => {
          // console.log('post response =====> ', JSON.stringify(res.data));
          if (callback) {
            callback(res.data, (status = true));
          }
        })
        .catch(function (error) {
          if (error.response !== undefined) {
            //   console.log('post error =====> ', JSON.stringify(error.response));
            if (error.response.status == 401) {
            } else {
              callback(error.response, (status = false));
            }
          }
        });
    } else {
      callback(variableStrings.checkNetInfoMessage);
    }
  },

  scrollToIndex: (flatListRef) => {
    flatListRef.scrollToIndex({ animated: true, index: index });
  },

  // Social Login

  fbLogin: async (callback) => {
    LoginManager.logOut();
    var collection = {};
    collection.success = false;
    LoginManager.setLoginBehavior("WEB_ONLY");
    setTimeout(() => {
      LoginManager.logInWithPermissions(["email"]).then(
        async function (result) {
          if (result.isCancelled) {
            console.log("Login cancelled");
            collection.message = variableStrings.fbLoginCancelled;
            callback(collection);
          } else {
            await AccessToken.getCurrentAccessToken().then((data) => {
              const { accessToken } = data;
              Util.userDataFromFacebook(accessToken, callback);
            });
          }
        },
        function (error) {
          console.log("Login fail with error: " + error);
          collection.message = variableStrings.fbLoginFail + error;
          callback(collection);
        }
      );
    }, 200);
  },

  userDataFromFacebook: async (token, callback) => {
    var temp = {};
    var collection = {};
    await fetch(
      "https://graph.facebook.com/v2.5/me?fields=id,email,first_name,last_name,name,middle_name,picture.type(large)&access_token=" +
        token
    )
      .then(async (response) => {
        response.json().then(async (json) => {
          if (json) {
            temp.first_name = "first_name" in json ? json.first_name : "";
            temp.last_name = "last_name" in json ? json.last_name : "";
            temp.social_id = "id" in json ? json.id : "";
            temp.email = "email" in json ? json.email : "";
            temp.login_type = "fb";
            temp.device_token = await Util.getFirebaseToken();
            temp.profile_pic =
              "picture" in json ? json?.picture?.data?.url : "";
          }
          if (callback) {
            collection.success = true;
            collection.message = variableStrings.fbLoginSuccess;
            collection.data = temp;
            callback(collection);
          }
        });
      })
      .catch(() => {
        console.log("ERROR GETTING DATA FROM FACEBOOK");
        if (callback) {
          collection.success = false;
          collection.message = variableStrings.fbGettingError;
          callback(collection);
        }
      });
  },

  fbLogout: async () => {
    LoginManager.logOut();
  },

  googleLogin: async (callback) => {
    var collection = {};
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      Util.returnGoogleUserInfo(userInfo?.user, callback);
    } catch (error) {
      var message = "";
      collection.success = false;
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.error("GoogleSignin user cancelled the login flow " + error);
        message = variableStrings.googleLoginCancelled;
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.error("GoogleSignin operation is in progress already " + error);
        message = variableStrings.googleLoginAlreadyInProcess;
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.error(
          "GoogleSignin play services not available or outdated " + error
        );
        message = variableStrings.googlePlayServicesNotAvailableOrOutdated;
      } else {
        console.error("GoogleSignin error other " + error, error.code);
      }
      collection.message = message;
      callback(collection);
    }
  },

  getCurrentGoogleUserInfo: async (callback) => {
    var collection = {};
    try {
      const userInfo = await GoogleSignin.signInSilently();
      Util.returnGoogleUserInfo(userInfo?.user, callback);
      console.error(
        "GoogleSignin current userInfo " + JSON.stringify(userInfo)
      );
    } catch (error) {
      var message = "";
      collection.success = false;
      if (error.code === statusCodes.SIGN_IN_REQUIRED) {
        // user has not signed in yet
        message = variableStrings.googleUserNotLoggedIn;
      } else {
        // some other error
        message = variableStrings.googleGettingSomeError;
      }
      collection.message = message;
      callback(collection);
    }
  },

  isGoogleSignedIn: async () => {
    const isSignedIn = await GoogleSignin.isSignedIn();
    console.error("isGoogleSignedIn >> " + isSignedIn);
    return isSignedIn;
  },

  getCurrentGoogleUser: async (callback) => {
    const userInfo = await GoogleSignin.getCurrentUser();
    Util.returnGoogleUserInfo(userInfo?.user, callback);
    console.error(
      "GoogleSignin current userInfo " + JSON.stringify(currentUser)
    );
    return currentUser;
  },

  googleLogout: async () => {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    } catch (error) {
      console.error(error);
    }
  },

  revokeGoogleAccess: async () => {
    try {
      await GoogleSignin.revokeAccess();
      console.log("deleted");
    } catch (error) {
      console.error(error);
    }
  },

  getGoogleUserInfo: async (callback) => {
    var temp = "";
    if (await Util.isGoogleSignedIn()) {
      temp = await Util.getCurrentGoogleUser(callback);
    }
    console.error("getGoogleUserInfo " + JSON.stringify(temp));
  },

  returnGoogleUserInfo: async (json, callback) => {
    var collection = {};
    var temp = {};
    if (json) {
      temp.first_name = "givenName" in json ? json.givenName : "";
      temp.last_name = "familyName" in json ? json.familyName : "";
      temp.social_id = "id" in json ? json.id : "";
      temp.email = "email" in json ? json.email : "";
      temp.login_type = "google";
      temp.device_token = await Util.getFirebaseToken();
      temp.profile_pic = "photo" in json ? json.photo : "";
      if (callback) {
        collection.success = true;
        collection.message = variableStrings.googleLoginSuccess;
        collection.data = temp;
        callback(collection);
      }
    } else {
      collection.success = false;
      collection.message = variableStrings.googleGettingSomeError;
      if (callback) {
        callback(collection);
      }
    }
  },
  getDifference: (date) => {
    const today = new Date();
    const endDate = new Date(date);
    const days = parseInt((today - endDate) / (1000 * 60 * 60 * 24));
    const hours = parseInt((Math.abs(endDate - today) / (1000 * 60 * 60)) % 24);
    const minutes = parseInt(
      (Math.abs(endDate.getTime() - today.getTime()) / (1000 * 60)) % 60
    );
    const seconds = parseInt(
      (Math.abs(endDate.getTime() - today.getTime()) / 1000) % 60
    );
    switch (true) {
      case days >= 25:
        return moment(endDate).format("DD MMM YYYY");
      case days >= 1:
        return days + " days ago";
      case hours >= 1:
        return hours + " hours ago";
      case minutes >= 1:
        return minutes + " minutes ago";
      default:
        return "Just now";
    }
  },
  truncate: (title, length) =>
    title?.length > length ? title?.slice(0, length) + "..." : title,
  onShare: async (item) => {
    let options = {
      url: item,
      title: "Share via",
      message: "Hii",
    };
    Share.open(options)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        err && console.log(err);
      });
  },
  onShareAnimalDetails: async (item, details) => {
    let options = {
      url: item,
      title: "Share via",
      message: `Hii !!${details} `,
    };
    Share.open(options)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        err && console.log(err);
      });
  },

  isHindiText: (text) => {
    const hindiRegex = /[\u0900-\u097F]/; // Regular expression for Hindi characters
    return hindiRegex.test(text);
  },

  formatDateRange: (eventDates) => {
    if (eventDates) {
      const startDate = new Date(eventDates.start);
      const endDate = new Date(eventDates.end);
      const startYear = startDate.getFullYear(),
        endYear = endDate.getFullYear(),
        startMonth = startDate.getMonth(),
        endMonth = endDate.getMonth();
      let dateRange = [
        moment(eventDates.start)
          .format("DD MMM YY")
          .split(" ")
          .splice(
            0,
            startYear !== endYear ? 3 : startMonth !== endMonth ? 2 : 1
          )
          .join(" "),

        moment(eventDates.end).format("DD MMM YY"),
      ];
      if (startDate.getDate() === endDate.getDate()) {
        return moment(eventDates.start).format("DD MMMM YYYY");
      } else {
        return dateRange.join(" - ");
      }
    } else {
      return "invalid date";
    }
  },
  paperType: () => {
    return [
      { logo: Imp.Image.wifii, label: "Oral Presentation", value: "Oral" },
      {
        logo: Imp.Image.virtual,
        label: "Virtual Presentation",
        value: "Virtual",
      },
      { logo: Imp.Image.poster, label: "Poster Presentation", value: "Poster" },
      { logo: Imp.Image.symposium, label: "Symposium", value: "Symposium" },
      { logo: Imp.Image.workshop, label: "Workshop", value: "Workshop" },
    ];
  },
  removeTags: (str) => {
    var s = str?.replace(/(<([^>]+)>)/gi, " ");
    return s?.replace(/(&nbsp;)*/gm, "");
  },
  validateEmail: (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  },
  isPermitted: (array, key) =>
    array
      ? array?.findIndex((ele) => ele?.event_permission_key === key) < 0
        ? false
        : true
      : true,
  checkScreen: () => {
    const permissionData = useSelector((store) => store?.permissionData);
    return permissionData?.renderScreenName;
  },
};

const api = async (type) => {
  var token = await Util.getToken();
  create({
    baseURL: constants.URL,
    headers: {
      Accept: "application/json",
      "Content-Type": type,
      Authorization: token ? Util.getToken() : "",
    },
  });
  // if (token) {
  //   create({
  //     baseURL: 'https://api.github.com',
  //     headers: {
  //       Accept: 'application/json',
  //       'Content-Type': type,
  //       Authorization: Util.getToken(),
  //     },
  //   });
  // } else {
  //   create({
  //     baseURL: 'https://api.github.com',
  //     headers: {
  //       Accept: 'application/json',
  //       'Content-Type': type,
  //     },
  //   });
  // }
};

const callApiMethod = async (type, url, collection, method) => {
  if (method) {
    return await api(type).post(url, collection);
  } else {
    return await api(type).get(url, collection);
  }
};

const callApi = async (
  url,
  collection,
  callback,
  multipart,
  methodPost = true
) => {
  if (await Util.isNetAvailable()) {
    var type = "application/json";
    if (multipart) {
      type = "multipart/form-data";
    }
    console.log(methodPost + " =====> ", url + " " + collection);
    callApiMethod(type, url, collection, methodPost)
      .then((res) => {
        console.log("post response =====> ", JSON.stringify(res.data));
        if (callback) {
          callback(res.data);
        }
      })
      .catch(function (error) {
        if (error.response !== undefined) {
          console.log("post error =====> ", JSON.stringify(error.response));
          if (error.response.status == 401) {
          } else {
            callback(error.response);
          }
        }
      });
  } else {
    callback(variableStrings.checkNetInfoMessage);
  }
};

const callApi_get = async (url, token) => {
  return await axios.get(url, {
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
    },
  });
};

const callApi_post = async function go(url, pram, token, type) {
  console.log("calling 2"); // Log By Mohit
  return await axios.post(url, pram, {
    headers: {
      // Accept: "application/json",
      "Content-Type": type,
      Authorization: token,
    },
    crossDomain: true,
  });
};

const callApi_put = async function go(url, pram, token, type) {
  return await axios.put(url, pram, {
    headers: {
      Accept: "application/json",
      "Content-Type": type,
      Authorization: token,
    },
    crossDomain: true,
  });
};

const callApi_delete = async function go(url, token, type, pram) {
  return await axios.delete(url, {
    headers: {
      Accept: "application/json",
      "Content-Type": type,
      Authorization: token,
    },
    data: pram,
    crossDomain: true,
  });
};

const callApi_postNoToken = async function go(url, pram, type) {
  return await axios.post(url, pram, {
    headers: {
      Accept: "application/json",
      "Content-Type": type,
    },
    crossDomain: true,
  });
};

export default Util;
