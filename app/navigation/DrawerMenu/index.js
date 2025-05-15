import React, { useEffect, useState } from "react";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import {
  View,
  Keyboard,
  Image,
  Text,
  TouchableOpacity,
  Linking,
  Platform,
  Alert,
} from "react-native";
//import {AuthContext} from '../../reducer/context';
import { Imp } from ".././../BasicImport";
import { Icons } from "../../component/Icon/index";
import { useDispatch, useSelector } from "react-redux";
import { removeUserDetails } from "../../redux/slices/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Util from "../../utilities/util";
import DeviceInfo from "react-native-device-info";
import VersionCheck from "react-native-version-check";
import { black } from "react-native-paper/lib/typescript/styles/colors";
import { useNavigation } from "@react-navigation/native";
// import {Linking} from 'react-native';
// import VersionCheck from 'react-native-version-check';

function ItemDrawer(props) {
  let {
    iconName,
    iconType = "material-community",
    color = "#757575",
    iconSize = Imp.Util.normalize(25),
    style,
    onPress,
    label,
    labelStyle,
    iconRight = "chevron-right",
    iconRightType = "feather",
    iconRigtSize = Imp.Util.normalize(20),
    iconRightColor = "#757575",
    outerStyle,
  } = props;

  return (
    <>
      <View
        style={[
          Imp.GlobalStyle.flexRow,
          Imp.GlobalStyle.alignItemsCenter,
          Imp.GlobalStyle.justifyCenter,
          {
            borderBottomColor: Imp.COLOR.ThemeTextGray,
            borderBottomWidth: 0.5,
          },
          outerStyle,
        ]}
      >
        <DrawerItem
          style={[Imp.GlobalStyle.flex1, Imp.GlobalStyle.justifyCenter, style]}
          label={label}
          icon={() =>
            iconName && (
              <Icons
                type={iconType}
                name={iconName}
                size={iconSize}
                color={color}
              />
            )
          }
          labelStyle={[
            Imp.GlobalStyle.textBlack,
            Imp.GlobalStyle.fontBig,
            Imp.GlobalStyle.fontRegular,
            Imp.GlobalStyle.textAlignVerticalCenter,
            labelStyle,
          ]}
          onPress={onPress}
        />
        {/* {iconRight && (
          <Icons
            type={iconRightType}
            name={iconRight}
            size={iconRigtSize}
            color={iconRightColor}
            style={[Imp.GlobalStyle.mr10]}
          />
        )} */}
      </View>
    </>
  );
}

export function ItemDrawerNew(props) {
  let {
    iconName,
    iconType = "material-community",
    color = "#606060",
    iconSize = Imp.Util.normalize(20),
    style,
    onPress,
    label,
    labelStyle,
    outerStyle,
    img,
    right,
    name,
  } = props;
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        style={[
          Imp.GlobalStyle.flexRow,
          Imp.GlobalStyle.alignItemsCenter,
          Imp.GlobalStyle.mv10,
          Imp.GlobalStyle.pv10,

          outerStyle,
        ]}
      >
        <Image
          resizeMode="contain"
          style={{
            backgroundColor: "transparent",
            height: Util.getHeight(2),
            width: Util.getHeight(2),
            marginHorizontal: 20,
            tintColor: "black",
          }}
          source={Imp.Image.user}
        />

        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[
            Imp.GlobalStyle.fontMedium,
            Imp.GlobalStyle.fontS12,
            Imp.GlobalStyle.fontSemiBold,
            Imp.GlobalStyle.textAlignVerticalCenter,
            labelStyle,
            {
              width: "55%",
              color: color,
              marginLeft: !iconName ? Imp.Util.getHeight(1.8) : "0%",
            },
          ]}
        >
          {label}
        </Text>

        {/* {true && (
          <>
            <Icons
              type={iconType}
              name={name}
              size={20}
              onPress={onPress}
              color={color}
              style={[{ width: Imp.Util.getWidth(15) }, style]}
            />
          </>
        )} */}
      </TouchableOpacity>
    </>
  );
}

export function DrawerContent(props) {
  const liveVersion = useSelector((state) => state.auth.version);

  const [version, setVersion] = useState(null);
  const [policyView, setPolicyView] = useState(false);

  const [Animating, setAnimating] = useState(true);
  const dispatch = useDispatch();

  // VersionCheck.needUpdate().then(async res => {
  //   console.log(res); // true
  //   // if (res.isNeeded) {
  //   //   Linking.openURL(await VersionCheck.getStoreUrl()); // open store if update is needed.
  //   // }
  // });
  // setTimeout(() => {
  //   if (Platform.OS === "android") {
  //     getAppVersion();
  //   }
  // }, 300);
  // async function getAppVersion() {
  //   await VersionCheck.getLatestVersion({
  //     provider: "playStore", // for Android
  //   }).then((latestVersion) => {
  //     let appVersion = DeviceInfo.getVersion();
  //     if (!version) {
  //       console.log(appVersion, liveVersion);
  //       if (appVersion === latestVersion) {
  //         setAnimating(true);
  //       } else if (appVersion < latestVersion) {
  //         setAnimating(false);
  //       }
  //       setVersion(appVersion);
  //     }
  //   });

  //   // iOS: "1.0"
  //   // Android: "1.0" or "1.0.2-alpha.12"
  //   // Windows: ?
  // }
  const navigation = useNavigation();
  // function askLogout() {
  //   //console.log(locale);
  //   Alert.alert("Confirm", "Are you want to logout", [
  //     {
  //       text: "CANCEL",
  //       onPress: () => undefined,
  //     },
  //     {
  //       text: "OK",
  //       onPress: () => {
  //         // Util.toastMessage("Logout Successfully");
  //         console.log("remobe dspjdkasdksjdkka");
  //         navigation.replace("Login");

  //         // Imp.Util.deleteItem("userDetail");
  //         // Imp.Util.deleteItem("notificationCount");
  //         // Imp.Util.deleteItem("authToken");
  //         Imp.Util.call_Post_by_URI(Imp.Constant.LOG_OUT, {}, callbackCall);
  //       },
  //     },
  //   ]);
  // }

  function askLogout() {
    Alert.alert("Confirm", "Are you want to logout", [
      {
        text: "CANCEL",
        onPress: () => undefined,
      },
      {
        text: "OK",
        onPress: () => {
          Imp.Util.call_Post_by_URI(Imp.Constant.LOG_OUT, {}, () => {
            dispatch(removeUserDetails(""));
            navigation.replace("Login");
          });
        },
      },
    ]);
  }

  // const callbackCall = () => {
  //   // Util.toastMessage("Logout Successfully");

  //   // Imp.Util.deleteItem("userDetail");
  //   // Imp.Util.deleteItem("notificationCount");
  //   // Imp.Util.deleteItem("authToken");
  //   dispatch(removeUserDetails(""));
  // };
  changeLocale = (locale) => {
    console.log("locale");
    //console.log(locale);
    Alert.alert(Languages.Confirm, Languages.SwitchRtlConfirm, [
      {
        text: Languages.CANCEL,
        onPress: () => undefined,
      },
      {
        text: Languages.OK,
        onPress: () => {
          Languages.setLanguage(locale);
          AsyncStorage.setItem("lang", locale);
          RNRestart.Restart();
        },
      },
    ]);
  };

  return (
    <>
      <View
        style={[
          Imp.GlobalStyle.flex1,
          {
            backgroundColor: Imp.COLOR.EXTRA_COLORS.WHITE,
            marginTop: 15,
            alignContent: "center",
          },
        ]}
      >
        <View
          style={[
            Imp.GlobalStyle.flexRow,
            {
              width: "100%",
              height: Imp.Util.getHeight(4),
              marginTop: Imp.Util.getHeight(3),
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.2}
            style={[
              {
                backgroundColor: "#fffff",
                paddingLeft: Imp.Util.normalize(12),
              },
            ]}
            onPress={() => {
              Keyboard.dismiss();
              props.navigation.toggleDrawer();
            }}
          >
            {/* <Icons
                type={"entypo"}
                color={"#757575"}
                name={"menu"}
                size={Imp.Util.normalize(25)}
              /> */}
          </TouchableOpacity>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              width: "100%",
              justifyContent: "space-between",
              marginHorizontal: 10,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                props.navigation.navigate("Dashboard");
              }}
            >
              <Text
                style={{ color: "black", fontSize: 22, fontWeight: "bold" }}
              >
                JollyGo Teams
              </Text>
              {/* <Image
                  resizeMode={"contain"}
                  style={[
                    [
                      {
                        height: Imp.Util.getHeight(5),
                        width: Imp.Util.getWidth(5),
                      },
                    ],
                  ]}
                  source={Imp.Image.menu}
                /> */}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                Keyboard.dismiss();
                //toggleDrawer();
              }}
            >
              {/* <Image
                source={Imp.Image.drawer}
                style={{
                  height: 25,
                  width: 25,
                  alignSelf: "center",
                  tintColor: "grey",
                }}
              /> */}
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={[
            {
              height: 1,
              width: "95%",
              backgroundColor: "#D6D6D6",
              alignSelf: "center",
              marginTop: Util.getHeight(2),
            },
          ]}
        />
        <ItemDrawerNew
          iconName={"logout"}
          label={"Profile"}
          onPress={() => {
            props.navigation.toggleDrawer();
            props.navigation.navigate("EditProfile");
          }}
        />

        <View
          style={{
            position: "absolute",
            bottom: 0,
            justifyContent: "center",
            alignContent: "center",
            alignItems: "center",
            alignSelf: "center",
          }}
        >
          <TouchableOpacity
            style={{
              width: Util.getWidth(40),
              elevation: 5,
              borderRadius: 20,
              backgroundColor: "white",
              marginBottom: 15,
              alignContent: "center",
              alignItems: "center",
              paddingHorizontal: 10,
              paddingVertical: 10,
            }}
            onPress={() => {
              props.navigation.toggleDrawer();
              askLogout();
            }}
          >
            <Text style={{ color: "black", textAlign: "center" }}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}
